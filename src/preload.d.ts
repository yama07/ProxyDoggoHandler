import type {
  AppApi,
  ElectronShellApi,
  PrefsStoreApi,
  PrefsWindowApi,
  SystemApi,
} from "#main/preload.ts";

declare global {
  interface Window {
    app: AppApi;
    electronShell: ElectronShellApi;
    system: SystemApi;
    prefsWindow: PrefsWindowApi;
    prefsStore: PrefsStoreApi;
  }
}
