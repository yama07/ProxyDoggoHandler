import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: {
      main: "#6d4c41",
      light: "#9c786c",
      dark: "#40241a",
    },
    secondary: {
      main: "#fb8c00",
      light: "#ffbd45",
      dark: "#c25e00",
    },
    background: {
      default: "#F5F5F5",
    },
  },
  typography: {
    fontFamily: ["Roboto", "Noto Sans JP"].join(","),
  },
});
