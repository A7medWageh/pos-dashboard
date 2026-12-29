import { create } from "zustand";
import type {
  AuthUser,
  TenantOwnerProfile,
} from "@/services/tenant-owner/types";
import { profileToAuthUser } from "@/services/tenant-owner/api";
import * as api from "@/lib/api";

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  isAdmin: () => boolean;
  isGuest: () => boolean;
  userName: () => string;
  displayName: () => string;
  avatarUrl: () => string;
  subscriptionLabel: () => string;
  setLoginLoading: (loading: boolean) => void;
  applyLoginSuccess: (token: string, user: AuthUser | null) => void;
  applyProfile: (p: TenantOwnerProfile) => void;
  clearSession: () => void;
  logout: () => void;
  logoutWithApi: () => Promise<void>;
  initAuth: () => void;
}

export type { AuthUser };

function writeAuthCookie(token: string): void {
  if (typeof window === "undefined") return;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `accessToken=${encodeURIComponent(token)}; path=/; max-age=2592000; SameSite=Lax${secure}`;
}

function clearAuthCookie(): void {
  if (typeof window === "undefined") return;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `accessToken=; path=/; max-age=0; SameSite=Lax${secure}`;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  loading: false,

  isAdmin: () => get().user?.role === "admin",
  isGuest: () => !get().isAuthenticated,
  userName: () => (get().user?.name as string) || "Guest",
  displayName: () => {
    const u = get().user;
    if (!u) return "";
    return (
      (u.company_name as string) ||
      (u.username as string) ||
      (u.name as string) ||
      (u.email as string) ||
      ""
    );
  },
  avatarUrl: () => (get().user?.avatar as string) || "",
  subscriptionLabel: () => {
    if (get().user?.subscription_package_title)
      return get().user!.subscription_package_title!;
    return "—";
  },

  setLoginLoading: (loading: boolean) => {
    set({ loading });
  },

  applyLoginSuccess: (token: string, user: AuthUser | null) => {
    set({ token, isAuthenticated: true, user });
    if (typeof window !== "undefined") {
      localStorage.setItem("accessToken", token);
      writeAuthCookie(token);
      if (user) {
        try {
          localStorage.setItem("userData", JSON.stringify(user));
        } catch {
          /* ignore */
        }
      } else {
        localStorage.removeItem("userData");
      }
    }
  },

  applyProfile: (p: TenantOwnerProfile) => {
    const u = profileToAuthUser(p);
    set({ user: u });
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("userData", JSON.stringify(u));
      } catch {
        /* ignore */
      }
    }
  },

  clearSession: () => {
    set({ user: null, token: null, isAuthenticated: false });
    if (typeof window !== "undefined") {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("auth_token");
      localStorage.removeItem("userData");
      localStorage.removeItem("userAbilities");
      clearAuthCookie();
    }
  },

  logout: () => {
    get().clearSession();
  },

  logoutWithApi: async () => {
    try {
      const { requestTenantLogout } = await import(
        "@/services/tenant-owner/api"
      );
      await requestTenantLogout(api.post);
    } catch {
      /* ignore */
    }
    get().clearSession();
  },

  initAuth: () => {
    if (typeof window === "undefined") return;
    const token = localStorage.getItem("accessToken");
    if (!token) return;
    let user: AuthUser | null = null;
    try {
      const raw = localStorage.getItem("userData");
      if (raw) user = JSON.parse(raw) as AuthUser;
    } catch {
      /* ignore */
    }
    set({
      token,
      user,
      isAuthenticated: Boolean(token && user),
    });
  },
}));
