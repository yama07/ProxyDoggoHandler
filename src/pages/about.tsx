import { useLoaderData } from "react-router";
import { Box, CssBaseline, Link, ThemeProvider, Typography } from "@mui/material";

import { theme } from "#renderer/lib/theme.ts";

export async function aboutLoader() {
  const [name, version, copyright, homepage] = await Promise.all([
    window.app.getName(),
    window.app.getVersion(),
    window.app.getCopyright(),
    window.app.getHomepage(),
  ]);

  return { name, version, copyright, homepage };
}

const About: React.FC = () => {
  const { name, version, copyright, homepage } = useLoaderData() as Awaited<
    ReturnType<typeof aboutLoader>
  >;

  const openUrl = () => window.electronShell.openExternal(homepage);

  return (
    <>
      <meta name="theme-color" content={theme.palette.primary.main} />

      <CssBaseline />

      <ThemeProvider theme={theme}>
        <Box
          component="main"
          sx={{
            WebkitUserSelect: "none",
            height: "100vh",
            width: "100vw",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            p: (theme) => theme.spacing(4),
          }}
        >
          <img src="/app-icon.png" alt="App icon" draggable="false" height="200" />
          <Typography variant="h5">{name}</Typography>
          <Typography variant="subtitle1">{version}</Typography>{" "}
          <Typography variant="caption">{copyright}</Typography>
          <Link component="button" variant="body1" onClick={() => openUrl()}>
            {homepage}
          </Link>
          <Typography variant="body1"></Typography>
        </Box>
      </ThemeProvider>
    </>
  );
};

export default About;
