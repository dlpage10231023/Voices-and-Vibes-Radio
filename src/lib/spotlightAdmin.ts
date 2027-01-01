// Talks to the spotlight admin backend function. The password is checked on the
// server; the browser only keeps a short-lived session token for this tab.
const ENDPOINT = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/spotlight-admin`;
const KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string;
const TOKEN_KEY = "vv_spotlight_session";

export class AdminSessionExpired extends Error {}

export type NewSpotlightTrack = {
  artist: string;
  title: string;
  album: string | null;
  year: string | null;
  featured_week: string | null;
  audio_url: string | null;
  image_url: string | null;
};

export const hasSpotlightSession = () => !!sessionStorage.getItem(TOKEN_KEY);
export const clearSpotlightSession = () => sessionStorage.removeItem(TOKEN_KEY);

async function call(body: Record<string, unknown>) {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: KEY, Authorization: `Bearer ${KEY}` },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, ok: res.ok, data: data as { error?: string; token?: string } };
}

/** Returns null on success, or a message to show the person. */
export async function signInSpotlightAdmin(password: string): Promise<string | null> {
  try {
    const { ok, data } = await call({ action: "login", password });
    if (ok && data.token) {
      sessionStorage.setItem(TOKEN_KEY, data.token);
      return null;
    }
    return data.error || "Could not sign in. Please try again.";
  } catch {
    return "Could not reach the server. Please try again.";
  }
}

async function write(body: Record<string, unknown>) {
  const { status, ok, data } = await call({ ...body, token: sessionStorage.getItem(TOKEN_KEY) ?? "" });
  if (status === 401) {
    clearSpotlightSession();
    throw new AdminSessionExpired(data.error || "Please enter the admin password again.");
  }
  if (!ok) throw new Error(data.error || "Something went wrong.");
}

export const addSpotlightTrack = (track: NewSpotlightTrack) => write({ action: "add", track });
export const deleteSpotlightTrack = (id: string) => write({ action: "delete", id });
