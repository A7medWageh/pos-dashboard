import { create } from "zustand";

interface Modal {
  id: string;
  component: string;
  props?: Record<string, unknown>;
}

interface Notification {
  id: string;
  message: string;
  type: "success" | "error" | "warning" | "info";
}

interface UIState {
  /** Initial app load splash - set false after 150ms to trigger LoadingScreen exit */
  appInitialLoading: boolean;
  loading: boolean;
  loadingMessage: string;
  sidebarOpen: boolean;
  modals: Modal[];
  notifications: Notification[];
  showLoading: (message?: string) => void;
  hideLoading: () => void;
  setAppInitialLoadingDone: () => void;
  toggleSidebar: () => void;
  openSidebar: () => void;
  closeSidebar: () => void;
  openModal: (component: string, props?: Record<string, unknown>) => string;
  closeModal: (id: string) => void;
  closeAllModals: () => void;
  addNotification: (
    message: string,
    type?: "success" | "error" | "warning" | "info"
  ) => string;
  removeNotification: (id: string) => void;
}

export const useUIStore = create<UIState>((set, get) => ({
  appInitialLoading: true,
  loading: false,
  loadingMessage: "",
  sidebarOpen: false,
  modals: [],
  notifications: [],

  showLoading: (message = "Loading...") =>
    set({ loading: true, loadingMessage: message }),

  hideLoading: () => set({ loading: false, loadingMessage: "" }),

  /** Call after ~150ms to trigger loading screen exit animation */
  setAppInitialLoadingDone: () => set({ appInitialLoading: false }),

  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),

  openSidebar: () => set({ sidebarOpen: true }),

  closeSidebar: () => set({ sidebarOpen: false }),

  openModal: (component: string, props?: Record<string, unknown>) => {
    const id = `modal-${Date.now()}`;
    set((s) => ({
      modals: [...s.modals, { id, component, props }],
    }));
    return id;
  },

  closeModal: (id: string) =>
    set((s) => ({
      modals: s.modals.filter((m) => m.id !== id),
    })),

  closeAllModals: () => set({ modals: [] }),

  addNotification: (
    message: string,
    type: "success" | "error" | "warning" | "info" = "info"
  ) => {
    const id = `notification-${Date.now()}`;
    set((s) => ({
      notifications: [...s.notifications, { id, message, type }],
    }));
    setTimeout(() => {
      get().removeNotification(id);
    }, 5000);
    return id;
  },

  removeNotification: (id: string) =>
    set((s) => ({
      notifications: s.notifications.filter((n) => n.id !== id),
    })),
}));
