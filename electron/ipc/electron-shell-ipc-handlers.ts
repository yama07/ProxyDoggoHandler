import { ipcMain, shell } from "electron";

import channels from "./channels";
import type { IpcHandler, Register, Unregister } from "./ipc-handler";

export const electronShellIpcHandler: IpcHandler = () => {
  const register: Register = () => {
    ipcMain.on(channels.electronShell.openExternal, (_, url: string) => shell.openExternal(url));
  };

  const unregister: Unregister = () => {
    ipcMain.removeAllListeners(channels.electronShell.openExternal);
  };

  return { register, unregister };
};
