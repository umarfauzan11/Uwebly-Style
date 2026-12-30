export type UweblyTheme = 'light' | 'dark' | 'color-blind' | 'color-blind-dark';

export interface UweblyToastOptions {
  duration?: number;
  type?: 'info' | 'success' | 'warning' | 'danger' | 'error';
}

export interface UweblyConfirmOptions {
  title?: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  danger?: boolean;
}

export interface UweblyCompanionAPI {
  version: string;
  setTheme(theme: UweblyTheme): void;
  getTheme(): UweblyTheme;
  showModal(selectorOrEl: string | Element): void;
  hideModal(selectorOrEl?: string | Element): void;
  showBottomSheet(selectorOrEl: string | Element): void;
  hideBottomSheet(selectorOrEl?: string | Element): void;
  showTab(triggerEl: Element): void;
  toast(message: string, options?: UweblyToastOptions): void;
  confirm(options?: UweblyConfirmOptions): Promise<boolean>;
}

declare global {
  interface Window {
    Uwebly: UweblyCompanionAPI;
  }
}

export {};
