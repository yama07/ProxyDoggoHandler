import fs from "node:fs";
import path from "node:path";
import { app, ipcMain } from "electron";

import { APP_ROOT } from "#main/_path.ts";
import channels from "./channels";
import type { IpcHandler, Register, Unregister } from "./ipc-handler";

export const appIpcHandler: IpcHandler = () => {
  const register: Register = () => {
    ipcMain.handle(channels.app.getName, (): string => "Proxy Doggo Handler");

    ipcMain.handle(channels.app.getVersion, (): string => app.getVersion());

    ipcMain.handle(
      channels.app.getHomepage,
      (): string =>
        JSON.parse(fs.readFileSync(path.join(APP_ROOT, "package.json"), "utf8"))["homepage"],
    );

    ipcMain.handle(channels.app.getCopyright, (): string => "Copyright © 2022 Naoki Yamamot");
  };

  const unregister: Unregister = () => {
    ipcMain.removeHandler(channels.app.getName);
    ipcMain.removeHandler(channels.app.getVersion);
    ipcMain.removeHandler(channels.app.getHomepage);
    ipcMain.removeHandler(channels.app.getCopyright);
  };

  return { register, unregister };
};
