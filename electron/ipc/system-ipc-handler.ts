import { ipcMain } from "electron";

import { platformUtils } from "#main/helpers/platform-utils.ts";
import type { Platform } from "#shared/platform.ts";

import channels from "./channels";
import type { IpcHandler, Register, Unregister } from "./ipc-handler";

export const systemIpcHandler: IpcHandler = () => {
  const register: Register = () => {
    ipcMain.handle(channels.system.platform, (): Platform => platformUtils.platform);
  };

  const unregister: Unregister = () => {
    ipcMain.removeHandler(channels.system.platform);
  };

  return { register, unregister };
};
