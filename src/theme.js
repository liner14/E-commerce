/**
 * theme.js — MUI custom theme configuration.
 *
 * Creates a theme factory that accepts a mode ("light" | "dark")
 * and returns a fully configured Material UI theme with custom
 * palette, typography, shape, and component overrides.
 */

import { createTheme } from "@mui/material/styles";

/**
 * Returns a MUI theme object for the given mode.
 * @param {"light"|"dark"} mode
 */
const getTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: "#5C6BC0", // indigo-ish
        light: "#8E99D6",
        dark: "#3949AB",
      },
      secondary: {
        main: "#FF7043",
      },
      background: {
        default: mode === "light" ? "#F5F5F7" : "#121212",
        paper: mode === "light" ? "#FFFFFF" : "#1E1E1E",
      },
    },
    typography: {
      fontFamily: "'Inter', 'Roboto', 'Helvetica Neue', sans-serif",
      h4: { fontWeight: 800 },
      h5: { fontWeight: 700 },
      h6: { fontWeight: 700 },
    },
    shape: {
      borderRadius: 16,
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: "none",
            fontWeight: 600,
            borderRadius: 12,
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontWeight: 600,
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 16,
          },
        },
      },
    },
  });

export default getTheme;
