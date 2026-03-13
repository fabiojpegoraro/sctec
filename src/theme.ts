"use client";

import { createTheme } from "@mui/material";

const theme = createTheme({
  cssVariables: true,
  palette: {
    primary: {
      main: "#27376aff",
    },
    secondary: {
      main: "#bb8008ff",
    },
    background: {
      default: "#f5f5f5",
    },
  },
  typography: {
    fontFamily: "var(--font-inter), sans-serif",
  },
});

export default theme;
