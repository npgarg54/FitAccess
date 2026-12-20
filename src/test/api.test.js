import { describe, it, expect, vi, beforeEach } from "vitest";
import { fetchGyms, loginUserApi, registerUserApi } from "../services/api";

describe("API service (JSON Server)", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("fetches gyms from /gyms endpoint", async () => {
    const mockGyms = [{ id: "gym-1", name: "FitAccess Iron Hub" }];
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockGyms,
    });

    const data = await fetchGyms();
    expect(data).toEqual(mockGyms);
    expect(globalThis.fetch).toHaveBeenCalledWith(
      expect.stringContaining("/gyms"),
      expect.any(Object)
    );
  });

  it("authenticates a matching user and rejects invalid credentials", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [
        { id: "u1", email: "user@test.com", password: "password", role: "user" },
      ],
    });

    const user = await loginUserApi({
      email: "user@test.com",
      password: "password",
      role: "user",
    });
    expect(user.email).toBe("user@test.com");

    await expect(
      loginUserApi({ email: "user@test.com", password: "wrong", role: "user" })
    ).rejects.toThrow("Invalid email, password, or account type.");
  });

  it("prevents duplicate registration and throws on HTTP error", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [{ id: "u1", email: "user@test.com" }],
    });

    await expect(
      registerUserApi({ email: "user@test.com", password: "password" })
    ).rejects.toThrow("An account with this email already exists.");

    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      statusText: "Internal Server Error",
    });

    await expect(fetchGyms()).rejects.toThrow("API error (500)");
  });
});
