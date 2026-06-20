import { renderHook, act } from "@testing-library/react";
import { useAuth, AuthProvider } from "@/context/AuthContext";
import { describe, it, expect, beforeEach } from "vitest";

describe("AuthContext", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("provides authentication context", () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <AuthProvider>{children}</AuthProvider>
    );
    const { result } = renderHook(() => useAuth(), { wrapper });

    expect(result.current).toHaveProperty("isAuthenticated");
    expect(result.current).toHaveProperty("username");
    expect(result.current).toHaveProperty("login");
    expect(result.current).toHaveProperty("logout");
  });

  it("returns false for invalid login credentials", () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <AuthProvider>{children}</AuthProvider>
    );
    const { result } = renderHook(() => useAuth(), { wrapper });

    let loginSuccess = false;
    act(() => {
      loginSuccess = result.current.login("wronguser", "wrongpass");
    });

    expect(loginSuccess).toBe(false);
    expect(result.current.isAuthenticated).toBe(false);
  });

  it("returns true and sets state for correct credentials", () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <AuthProvider>{children}</AuthProvider>
    );
    const { result } = renderHook(() => useAuth(), { wrapper });

    let loginSuccess = false;
    act(() => {
      loginSuccess = result.current.login("user", "password");
    });

    expect(loginSuccess).toBe(true);
    expect(result.current.isAuthenticated).toBe(true);
    expect(result.current.username).toBe("user");
  });

  it("persists auth state to localStorage", () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <AuthProvider>{children}</AuthProvider>
    );
    const { result } = renderHook(() => useAuth(), { wrapper });

    act(() => {
      result.current.login("user", "password");
    });

    const stored = localStorage.getItem("pm_auth");
    expect(stored).toBeDefined();
    if (stored) {
      const data = JSON.parse(stored);
      expect(data.isAuth).toBe(true);
      expect(data.user).toBe("user");
    }
  });

  it("clears auth state on logout", () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <AuthProvider>{children}</AuthProvider>
    );
    const { result } = renderHook(() => useAuth(), { wrapper });

    act(() => {
      result.current.login("user", "password");
    });

    expect(result.current.isAuthenticated).toBe(true);

    act(() => {
      result.current.logout();
    });

    expect(result.current.isAuthenticated).toBe(false);
    expect(result.current.username).toBeNull();
    expect(localStorage.getItem("pm_auth")).toBeNull();
  });
});
