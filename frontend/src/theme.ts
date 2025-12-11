// src/theme.ts
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1565c0", // richer blue
    },
    secondary: {
      main: "#00bfa5",
    },
    background: {
      default: "#f6f8fa",
      paper: "#ffffff",
    },
  },
  typography: {
    fontFamily: [
      "Inter",
      "Roboto",
      "-apple-system",
      "Segoe UI",
      "Helvetica Neue",
      "Arial",
    ].join(","),
    h4: {
      fontWeight: 700,
    },
    h5: {
      fontWeight: 700,
    },
  },
});

export default theme;
