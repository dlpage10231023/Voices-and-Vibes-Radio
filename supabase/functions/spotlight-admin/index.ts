// Spotlight admin: the only way to add or remove rotation tracks.
// The shared admin password is checked here, never in the browser.
import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3";

const SESSION_HOURS = 12;
const MIN_PASSWORD_LENGTH = 12;
const GATE = "spotlight-admin";

const text = (max: number) => z.string().trim().max(max);
const optionalText = (max: number) => text(max).nullish().transform((v) => (v ? v : null));
const optionalUrl = z.string().trim().url().max(1000).nullish().transform((v) => (v ? v : null));

const Body = z.discriminatedUnion("action", [
  z.object({ action: z.literal("login"), password: z.string().min(1).max(200) }),
  z.object({
    action: z.literal("add"),
    token: z.string().min(1).max(200),
    track: z.object({
      artist: text(200).min(1),
      title: text(200).min(1),
      album: optionalText(200),
      year: optionalText(20),
      featured_week: optionalText(100),
      audio_url: optionalUrl,
      image_url: optionalUrl,
    }),
  }),
  z.object({ action: z.literal("delete"), token: z.string().min(1).max(200), id: z.string().uuid() }),
]);

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

const hex = (buf: ArrayBuffer) =>
  [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");

const sha256 = async (value: string) =>
  hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)));

const hmac = async (key: string, message: string) => {
  const k = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(key),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return hex(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(message)));
};

// Constant-time comparison of two hex digests.
const sameDigest = (a: string, b: string) => {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
};

// Null keeps the admin locked: the password is missing or too short to resist guessing.
const passwordHash = async () => {
  const password = Deno.env.get("ADMIN_PASSWORD");
  return password && password.length >= MIN_PASSWORD_LENGTH ? await sha256(password) : null;
};

// The session is tied to the password, so changing the password signs everyone out.
const sign = (signingKey: string, expires: number, pwHash: string) =>
  hmac(signingKey, `${GATE}:${expires}:${pwHash}`);

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json(405, { error: "Method not allowed" });

  const url = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !serviceKey) return json(500, { error: "Server is not configured." });

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return json(400, { error: "Invalid request." });
  }
  const parsed = Body.safeParse(raw);
  if (!parsed.success) {
    return json(400, { error: "Invalid request.", fields: parsed.error.flatten().fieldErrors });
  }
  const body = parsed.data;

  const pwHash = await passwordHash();
  if (!pwHash) return json(503, { error: "The admin password has not been set up yet." });

  const admin = createClient(url, serviceKey, { auth: { persistSession: false } });

  if (body.action === "login") {
    const address = req.headers.get("cf-connecting-ip") ?? "none";
    const perAddress = `shared:${GATE}:${address}`;
    const overall = `shared:${GATE}`;
    const limits: [string, number, string][] = [
      [perAddress, 30, "15 minutes"],
      [overall, 3000, "1 hour"],
    ];
    for (const [key, limit, window] of limits) {
      const { data, error } = await admin.rpc("take_sign_in_attempt", {
        _key: key,
        _limit: limit,
        _window: window,
      });
      if (error || data !== true) {
        return json(429, { error: "Too many tries. Please wait a few minutes and try again." });
      }
    }
    if (!sameDigest(await sha256(body.password), pwHash)) {
      return json(401, { error: "Wrong password" });
    }
    await admin.from("sign_in_attempts").delete().eq("key", perAddress);
    await admin.rpc("return_sign_in_attempt", { _key: overall });

    const expires = Date.now() + SESSION_HOURS * 60 * 60 * 1000;
    return json(200, { token: `${expires}.${await sign(serviceKey, expires, pwHash)}` });
  }

  // Every write needs a valid, unexpired session from a correct password.
  const [expiresRaw, signature = ""] = body.token.split(".");
  const expires = Number(expiresRaw);
  if (
    !Number.isFinite(expires) ||
    expires < Date.now() ||
    !sameDigest(signature, await sign(serviceKey, expires, pwHash))
  ) {
    return json(401, { error: "Please enter the admin password again." });
  }

  if (body.action === "add") {
    const { data: last, error: orderError } = await admin
      .from("artist_spotlight")
      .select("sort_order")
      .eq("status", "live")
      .order("sort_order", { ascending: false })
      .limit(1)
      .maybeSingle();
    if (orderError) return json(500, { error: "Could not save the track." });

    const { error } = await admin.from("artist_spotlight").insert({
      ...body.track,
      status: "live",
      sort_order: last ? last.sort_order + 1 : 0,
    });
    if (error) return json(500, { error: "Could not save the track." });
    return json(200, { ok: true });
  }

  const { error } = await admin.from("artist_spotlight").delete().eq("id", body.id);
  if (error) return json(500, { error: "Could not delete the track." });
  return json(200, { ok: true });
});
