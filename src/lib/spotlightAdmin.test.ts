import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  addSpotlightTrack,
  AdminSessionExpired,
  deleteSpotlightTrack,
  hasSpotlightSession,
  signInSpotlightAdmin,
} from "./spotlightAdmin";

const mockFetch = vi.fn();
const reply = (status: number, body: unknown) => ({
  ok: status >= 200 && status < 300,
  status,
  json: async () => body,
});

beforeEach(() => {
  sessionStorage.clear();
  vi.stubGlobal("fetch", mockFetch);
  mockFetch.mockReset();
});
afterEach(() => vi.unstubAllGlobals());

describe("spotlight admin server access", () => {
  it("a rejected password cannot open the spotlight admin session", async () => {
    mockFetch.mockResolvedValue(reply(401, { error: "Wrong password" }));
    expect(await signInSpotlightAdmin("test-only-wrong-password")).toBe("Wrong password");
    expect(hasSpotlightSession()).toBe(false);
  });

  it("keeps only the issued session and sends it with spotlight writes", async () => {
    mockFetch.mockResolvedValueOnce(reply(200, { token: "test-session" }));
    expect(await signInSpotlightAdmin("test-only-password")).toBeNull();
    mockFetch.mockResolvedValueOnce(reply(200, { ok: true }));
    await deleteSpotlightTrack("11111111-1111-4111-8111-111111111111");
    const body = JSON.parse(mockFetch.mock.calls[1][1].body);
    expect(body.token).toBe("test-session");
    expect(body.action).toBe("delete");
    expect(body).not.toHaveProperty("password");
    expect(sessionStorage.getItem("vv_admin")).toBeNull();
  });

  it("removes rejected sessions and reports that signing in is needed", async () => {
    sessionStorage.setItem("vv_spotlight_session", "expired-test-session");
    mockFetch.mockResolvedValue(reply(401, { error: "Please enter the admin password again." }));
    await expect(deleteSpotlightTrack("11111111-1111-4111-8111-111111111111"))
      .rejects.toBeInstanceOf(AdminSessionExpired);
    expect(hasSpotlightSession()).toBe(false);
  });

  it("does not report success when the server rejects adding a track", async () => {
    sessionStorage.setItem("vv_spotlight_session", "test-session");
    mockFetch.mockResolvedValue(reply(500, { error: "Could not save the track." }));
    await expect(addSpotlightTrack({
      artist: "Test artist", title: "Test title", album: null, year: null,
      featured_week: null, audio_url: null, image_url: null,
    })).rejects.toThrow("Could not save the track.");
  });
});
