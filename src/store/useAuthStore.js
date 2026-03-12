import { create } from "zustand";
import authApi from "../services/authService";

export const useAuthStore = create((set) => ({
  user: null,
  loading: true,
  error: null,
  needAvatarSetup: false,

  clearError: () => set({ error: null }),

  login: async (form) => {
    set({ loading: true, error: null });

    try {
      const res = await authApi.login(form);
      if (res.data.accessToken) {
        localStorage.setItem("access_token", res.data.accessToken);
      }

      set({ user: res, loading: false });
      return true;
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : "Đăng nhập thất bại",
        loading: false,
      });
      return false;
    }
  },

  register: async (form) => {
    set({ loading: true, error: null });

    try {
      const u = await authApi.register(form);
      set({ user: u, loading: false, needAvatarSetup: true });
      return true;
    } catch (e) {
      set({
        error: e instanceof Error ? e.message : "Đăng ký thất bại",
        loading: false,
      });
      return false;
    }
  },

  logout: async () => {
    await authApi.logout();
    localStorage.removeItem("access_token");
    set({ user: null, needAvatarSetup: false });
  },

  skipAvatarSetup: () => set({ needAvatarSetup: false }),

  updateAvatar: async (file, color) => {
    if (file) {
      const state = useAuthStore.getState();
      const ud = state.user?.data ?? state.user ?? {};
      const userId = ud.id || ud.userId || ud.user_id;
      const res = await authApi.uploadAvatar(file, userId);
      const avatarUrl =
        res?.data?.avatar || res?.data?.url || res?.avatar || res?.url || "";
      set((s) => ({
        user: {
          ...s.user,
          data: { ...s.user?.data, avatar: avatarUrl },
        },
        needAvatarSetup: false,
      }));
    } else if (color) {
      await authApi.updateAvatarColor(color);
      set((s) => ({
        user: { ...s.user, data: { ...s.user?.data, avatarColor: color } },
        needAvatarSetup: false,
      }));
    }
  },

  checkAuth: async () => {
    try {
      const u = await authApi.fetchAccount();
      set({ user: u, loading: false });
    } catch (e) {
      set({ user: null, loading: false });
    }
  },
}));
