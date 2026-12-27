import { BrowserWindow, BrowserWindowConstructorOptions } from "electron";

import { PRELOAD_FILE, VITE_DEV_SERVER_URL } from "#main/_path.ts";
import { aggregateIpcHandlers, type IpcHandler } from "#main/ipc/ipc-handler.ts";
import { platformUtils } from "#main/helpers/platform-utils.ts";

const PREFERENCES_PAGE_PATH = "#/about";

let browserWindow: BrowserWindow | undefined;

const open = async (ipcHandlers?: IpcHandler[]) => {
  if (browserWindow !== undefined && !browserWindow.isDestroyed()) {
    browserWindow.show();
    browserWindow.focus();
    return;
  }

  const browserOptions: BrowserWindowConstructorOptions = {
    width: 400,
    height: 400,
    minWidth: 400,
    minHeight: 400,
    title: "About | Proxy Doggo Handler",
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

export const aboutWindow = {
  open,
};
