/**
 * Navbar.jsx — Top navigation bar.
 *
 * Features:
 *  • Brand logo / name
 *  • Cart icon with live item-count badge
 *  • Dark / Light mode toggle
 *  • Mobile-responsive design
 *  • Built with MUI AppBar, Toolbar, Badge, IconButton
 */

import { motion } from "framer-motion";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Box,
  Button,
  useTheme,
} from "@mui/material";
import { ShoppingCart, LightMode, DarkMode } from "@mui/icons-material";
import { useCart } from "../context/CartContext";

const Navbar = ({ currentPage, setCurrentPage }) => {
  const { cartCount, darkMode, toggleDarkMode } = useCart();
  const theme = useTheme();

  return (
    <AppBar
      component={motion.nav}
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      position="sticky"
      elevation={1}
      sx={{
        bgcolor: "background.paper",
        color: "text.primary",
        backdropFilter: "blur(12px)",
        borderBottom: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Toolbar
        sx={{ maxWidth: 1280, width: "100%", mx: "auto", px: { xs: 2, md: 4 } }}
      >
        {/* ─── Brand ─────────────────────────────────── */}
        <Typography
          variant="h6"
          component="button"
          onClick={() => setCurrentPage("home")}
          sx={{
            flexGrow: 1,
            background: "none",
            border: "none",
            cursor: "pointer",
            textAlign: "left",
            fontWeight: 800,
            letterSpacing: "-0.5px",
            color: "primary.main",
            "&:hover": { opacity: 0.8 },
          }}
        >
          Shop
          <Box component="span" sx={{ color: "text.primary" }}>
            Wave
          </Box>
        </Typography>

        {/* ─── Right Controls ────────────────────────── */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          {/* Home link */}
          <Button
            onClick={() => setCurrentPage("home")}
            size="small"
            sx={{
              fontWeight: 600,
              color: currentPage === "home" ? "primary.main" : "text.secondary",
            }}
          >
            Home
          </Button>

          {/* Dark mode toggle */}
          <IconButton onClick={toggleDarkMode} aria-label="Toggle dark mode">
            {darkMode ? <LightMode sx={{ color: "#FDD835" }} /> : <DarkMode />}
          </IconButton>

          {/* Cart button with badge */}
          <IconButton
            onClick={() => setCurrentPage("cart")}
            aria-label="Open cart"
          >
            <Badge
              badgeContent={cartCount}
              color="primary"
              component={motion.div}
              key={cartCount}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
            >
              <ShoppingCart />
            </Badge>
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
