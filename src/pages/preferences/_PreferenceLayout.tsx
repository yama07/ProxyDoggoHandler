import { Box, CssBaseline, ThemeProvider } from "@mui/material";
import { Outlet } from "react-router";

import { PreferenceProvider } from "#renderer/contexts/index.tsx";
import { usePlatformTheme } from "#renderer/hooks/usePlatformTheme.ts";

import AppDrawer from "#renderer/components/AppDrawer.tsx";
import AppHeader from "#renderer/components/AppHeader.tsx";
import WindowControl from "#renderer/components/WindowControl.tsx";
import { theme } from "#renderer/lib/theme.ts";

const PreferenceLayoutInner: React.FC = () => {
  const platformTheme = usePlatformTheme();

  return (
    <>
      <meta name="theme-color" content={theme.palette.primary.main} />

      <CssBaseline />

      <ThemeProvider theme={theme}>
        <Box
          sx={{
            display: "flex",
            WebkitUserSelect: "none",
            height: "100vh",
            width: "100vw",
          }}
        >
          <AppHeader sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }} />

          {platformTheme !== undefined && platformTheme !== "macos" && (
            <WindowControl sx={{ zIndex: (theme) => theme.zIndex.drawer + 2 }} />
          )}

          <AppDrawer />

          <Box
            component="main"
            sx={{
              p: (theme) => theme.spacing(4),
              pt: (theme) => theme.spacing(12), // AppHeaderの高さ分追加する
              flexGrow: 1,
              height: "100%",
              width: "100%",
            }}
          >
            <Outlet />
          </Box>
        </Box>
      </ThemeProvider>
    </>
  );
};

const PreferenceLayout: React.FC = () => {
  return (
    <PreferenceProvider>
      <PreferenceLayoutInner></PreferenceLayoutInner>
    </PreferenceProvider>
  );
};

export default PreferenceLayout;
