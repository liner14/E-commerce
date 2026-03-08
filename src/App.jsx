/**
 * App.jsx — Root application component.
 *
 * Manages page-level routing (Home / Cart) via simple state.
 * Wraps everything in MUI ThemeProvider, CartProvider, and Toaster.
 * Uses AnimatePresence for page-transition animations.
 */

import { useState, useMemo } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { AnimatePresence } from "framer-motion";
import { Toaster } from "react-hot-toast";

import getTheme from "./theme";
import { CartProvider, useCart } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";

/**
 * Inner component that reads dark mode from CartContext
 * and applies the correct MUI theme.
 */
const AppContent = () => {
  const { darkMode } = useCart();
  // Simple client-side "routing" — no external router needed for this mini app
  const [currentPage, setCurrentPage] = useState("home");

  // Recreate MUI theme whenever dark mode toggles
  const theme = useMemo(
    () => getTheme(darkMode ? "dark" : "light"),
    [darkMode],
  );

  return (
    <ThemeProvider theme={theme}>
      {/* MUI baseline reset — adapts to light/dark */}
      <CssBaseline />

      {/* Global toast container */}
      <Toaster position="bottom-right" toastOptions={{ duration: 2500 }} />

      {/* Navigation bar */}
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Page content with animated transitions */}
      <AnimatePresence mode="wait">
        {currentPage === "home" && <Home key="home" />}
        {currentPage === "cart" && (
          <Cart key="cart" setCurrentPage={setCurrentPage} />
        )}
      </AnimatePresence>
    </ThemeProvider>
  );
};

const App = () => (
  <CartProvider>
    <AppContent />
  </CartProvider>
);

export default App;
