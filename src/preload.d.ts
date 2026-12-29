import type { AppApi, ElectronShellApi, PrefsStoreApi, SystemApi } from "#main/preload.ts";

declare global {
  interface Window {
    app: AppApi;
    electronShell: ElectronShellApi;
    system: SystemApi;
    prefsStore: PrefsStoreApi;
  }
}
