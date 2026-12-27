export default {
  app: {
    getName: "app.getName",
    getVersion: "app.getVersion",
    getCopyright: "app.getCopyright",
    getHomepage: "app.getHomepage",
  },
  electronShell: {
    openExternal: "electron.shell.openExternal",
  },
  system: {
    platform: "system.platform",
  },
  prefsWindow: {
    close: "prefsWindow.close",
    maximize: "prefsWindow.maximize",
    unmaximize: "prefsWindow.unmaximize",
    minimize: "prefsWindow.minimize",
    isMaximized: "prefsWindow.isMaximized",
    onMaximize: "prefsWindow.onMaximize",
    onUnmaximize: "prefsWindow.onUnmaximize",
  },
  prefsStore: {
    getAppearance: "prefsStore.getAppearance",
    setAppearance: "prefsStore.setAppearance",
    onAppearanceDidChange: "prefsStore.onAppearanceDidChange",

    getProxy: "prefsStore.getProxy",
    setProxy: "prefsStore.setProxy",
    onProxyDidChange: "prefsStore.onProxyDidChange",

    getProfiles: "prefsStore.getProfiles",
    setProfiles: "prefsStore.setProfiles",
    onProfilesDidChange: "prefsStore.onProfilesDidChange",
  },
};
