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
