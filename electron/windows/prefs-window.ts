import { BrowserWindow, type BrowserWindowConstructorOptions } from "electron";
import windowStateKeeper from "electron-window-state";

import { platformUtils } from "#main/helpers/platform-utils.ts";
import { aggregateIpcHandlers, type IpcHandler } from "#main/ipc/ipc-handler.ts";
import { PRELOAD_FILE, VITE_DEV_SERVER_URL } from "#main/_path.ts";
import { URL } from "node:url";

const PREFERENCES_PAGE_PATH = "#/preferences/profiles";

let browserWindow: BrowserWindow | undefined;

const open = async (ipcHandlers?: IpcHandler[]) => {
  if (browserWindow !== undefined && !browserWindow.isDestroyed()) {
    browserWindow.show();
    browserWindow.focus();
    return;
  }
  const windowState = windowStateKeeper({
    defaultWidth: 1000,
    defaultHeight: 600,
  });

  const browserOptions: BrowserWindowConstructorOptions = {
    x: windowState.x,
    y: windowState.y,
    width: windowState.width,
    height: windowState.height,
    minWidth: 1000,
    minHeight: 600,
    titleBarStyle: "hidden",
    ...(platformUtils.isMacos
      ? {}
      : {
          titleBarOverlay: {
            color: "rgba(0, 0, 0, 0)",
            symbolColor: "#ffffff",
          },
        }),
    title: "環境設定 | Proxy Doggo Handler",
    webPreferences: {
      nodeIntegration: false,
      nodeIntegrationInWorker: false,
      contextIsolation: true,
      sandbox: true,
      preload: PRELOAD_FILE,
    },
    show: false,
  };
  browserWindow = new BrowserWindow(browserOptions);

  windowState.manage(browserWindow);

  // レンダリングの準備完了後にウィンドウを表示する
  browserWindow.once("ready-to-show", () => browserWindow?.show());

  if (ipcHandlers !== undefined) {
    const { register, unregister } = aggregateIpcHandlers(browserWindow, ipcHandlers);
    register();
    browserWindow.once("closed", () => unregister());
  }

  if (platformUtils.isDevelopment) {
    browserWindow.webContents.openDevTools({ mode: "detach" });

    const url = new URL(PREFERENCES_PAGE_PATH, VITE_DEV_SERVER_URL);
    await browserWindow.loadURL(url.toString());
  } else {
    await browserWindow.loadURL(`app://-${PREFERENCES_PAGE_PATH}`);
  }
};

export const prefsWindow = {
  open,
};
