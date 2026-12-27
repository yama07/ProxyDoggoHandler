import { contextBridge, ipcRenderer } from "electron";

import type { Platform } from "#shared/platform.ts";
import type { AppearancePreference } from "#shared/preference/appearancePreference.ts";
import type { ProfilesPreference } from "#shared/preference/profilePreference.ts";
import type { ProxyPreference } from "#shared/preference/proxyPreference.ts";

import channels from "./ipc/channels";

const appApi = {
  getName: (): Promise<string> => ipcRenderer.invoke(channels.app.getName),
  getVersion: (): Promise<string> => ipcRenderer.invoke(channels.app.getVersion),
  getCopyright: (): Promise<string> => ipcRenderer.invoke(channels.app.getCopyright),
  getHomepage: (): Promise<string> => ipcRenderer.invoke(channels.app.getHomepage),
};
export type AppApi = typeof appApi;
contextBridge.exposeInMainWorld("app", appApi);

const electronShellApi = {
  openExternal: (url: string) => ipcRenderer.send(channels.electronShell.openExternal, url),
};
export type ElectronShellApi = typeof electronShellApi;
contextBridge.exposeInMainWorld("electronShell", electronShellApi);

const systemApi = {
  platform: (): Promise<Platform> => ipcRenderer.invoke(channels.system.platform),
};
export type SystemApi = typeof systemApi;
contextBridge.exposeInMainWorld("system", systemApi);

const prefsWindowApi = {
  close: () => ipcRenderer.send(channels.prefsWindow.close),
  maximize: () => ipcRenderer.send(channels.prefsWindow.maximize),
  unmaximize: () => ipcRenderer.send(channels.prefsWindow.unmaximize),
  minimize: () => ipcRenderer.send(channels.prefsWindow.minimize),
  isMaximized: (): Promise<boolean> => ipcRenderer.invoke(channels.prefsWindow.isMaximized),
  onMaximize: (callback?: () => void) => {
    if (callback === undefined) {
      ipcRenderer.removeAllListeners(channels.prefsWindow.onMaximize);
    } else {
      ipcRenderer.on(channels.prefsWindow.onMaximize, callback);
    }
  },
  onUnmaximize: (callback?: () => void) => {
    if (callback === undefined) {
      ipcRenderer.removeAllListeners(channels.prefsWindow.onUnmaximize);
    } else {
      ipcRenderer.on(channels.prefsWindow.onUnmaximize, callback);
    }
  },
};
export type PrefsWindowApi = typeof prefsWindowApi;
contextBridge.exposeInMainWorld("prefsWindow", prefsWindowApi);

const prefsStoreApi = {
  getAppearance: (): Promise<AppearancePreference> =>
    ipcRenderer.invoke(channels.prefsStore.getAppearance),
  setAppearance: (preference: AppearancePreference) =>
    ipcRenderer.send(channels.prefsStore.setAppearance, preference),
  onAppearanceDidChange: (
    callback?: (newValue: AppearancePreference, oldValue: AppearancePreference) => void,
  ) => {
    if (callback === undefined) {
      ipcRenderer.removeAllListeners(channels.prefsStore.onAppearanceDidChange);
    } else {
      ipcRenderer.on(channels.prefsStore.onAppearanceDidChange, (_, newValue, oldValue) =>
        callback(newValue, oldValue),
      );
    }
  },

  getProxy: (): Promise<ProxyPreference> => ipcRenderer.invoke(channels.prefsStore.getProxy),
  setProxy: (preference: ProxyPreference) =>
    ipcRenderer.send(channels.prefsStore.setProxy, preference),
  onProxyDidChange: (callback?: (newValue: ProxyPreference, oldValue: ProxyPreference) => void) => {
    if (callback === undefined) {
      ipcRenderer.removeAllListeners(channels.prefsStore.onProxyDidChange);
    } else {
      ipcRenderer.on(channels.prefsStore.onProxyDidChange, (_, newValue, oldValue) =>
        callback(newValue, oldValue),
      );
    }
  },

  getProfiles: (): Promise<ProfilesPreference> =>
    ipcRenderer.invoke(channels.prefsStore.getProfiles),
  setProfiles: (preference: ProfilesPreference) =>
    ipcRenderer.send(channels.prefsStore.setProfiles, preference),
  onProfilesDidChange: (
    callback?: (newValue: ProfilesPreference, oldValue: ProfilesPreference) => void,
  ) => {
    if (callback === undefined) {
      ipcRenderer.removeAllListeners(channels.prefsStore.onProfilesDidChange);
    } else {
      ipcRenderer.on(channels.prefsStore.onProfilesDidChange, (_, newValue, oldValue) =>
        callback(newValue, oldValue),
      );
    }
  },
};
export type PrefsStoreApi = typeof prefsStoreApi;
contextBridge.exposeInMainWorld("prefsStore", prefsStoreApi);
