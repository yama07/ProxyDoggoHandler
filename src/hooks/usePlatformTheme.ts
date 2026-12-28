import { useContext } from "react";
import { appearancePrefContext } from "#renderer/contexts/AppearancePrefContext.ts";
import { useSystemProperties } from "#renderer/hooks/useSystemProperties.ts";

type PlatformTheme = ReturnType<typeof useSystemProperties>["platform"];

export const usePlatformTheme = (): PlatformTheme => {
  const { platform } = useSystemProperties();
  const { frameTheme } = useContext(appearancePrefContext);

  return frameTheme === "system" ? platform : frameTheme;
};
