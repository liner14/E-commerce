/**
 * Cart.jsx — Cart page with quantity controls and remove functionality.
 *
 * Features:
 *  • List of cart items with image, title, price
 *  • Quantity increment / decrement controls
 *  • Remove item button
 *  • Order summary with total price
 *  • Empty-cart state
 *  • Framer Motion page & list animations
 *  • Built with MUI Container, Paper, Typography, IconButton, Button, Divider
 */

import { motion, AnimatePresence } from "framer-motion";
import {
  Container,
  Typography,
  Box,
  Paper,
  IconButton,
  Button,
  Divider,
  Stack,
} from "@mui/material";
import {
  Delete,
  Add,
  Remove,
  ArrowBack,
  ShoppingCart,
} from "@mui/icons-material";
import toast from "react-hot-toast";
import { useCart } from "../context/CartContext";

// Page transition
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

// Individual item animation
const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.06, duration: 0.35 },
  }),
  exit: { opacity: 0, x: 30, transition: { duration: 0.25 } },
};

const Cart = ({ setCurrentPage }) => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  /** Remove with a toast confirmation */
  const handleRemove = (item) => {
    removeFromCart(item.id);
    toast.success(`${item.title} removed from cart`, {
      icon: "🗑️",
      style: { borderRadius: "12px", background: "#333", color: "#fff" },
    });
  };

  return (
    <Container
      maxWidth="md"
      component={motion.div}
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      sx={{ py: 4 }}
    >
      {/* ─── Back Button ─────────────────────────── */}
      <Button
        startIcon={<ArrowBack />}
        onClick={() => setCurrentPage("home")}
        sx={{ mb: 3 }}
      >
        Continue Shopping
      </Button>

      <Typography variant="h4" fontWeight={800} gutterBottom>
        Your Cart
      </Typography>

      {cart.length === 0 ? (
        /* ─── Empty State ───────────────────────── */
        <Box sx={{ textAlign: "center", py: 10 }}>
          <ShoppingCart sx={{ fontSize: 64, color: "text.disabled", mb: 2 }} />
          <Typography variant="h6" color="text.disabled" fontWeight={600}>
            Your cart is empty
          </Typography>
          <Typography variant="body2" color="text.disabled" sx={{ mt: 0.5 }}>
            Start adding some products!
          </Typography>
          <Button
            variant="contained"
            onClick={() => setCurrentPage("home")}
            sx={{ mt: 3 }}
          >
            Browse Products
          </Button>
        </Box>
      ) : (
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", lg: "row" },
            gap: 4,
          }}
        >
          {/* ─── Cart Items List ────────────────── */}
          <Stack spacing={2} sx={{ flex: 1 }}>
            <AnimatePresence>
              {cart.map((item, i) => (
                <Paper
                  key={item.id}
                  component={motion.div}
                  custom={i}
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  layout
                  elevation={2}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    p: 2,
                    borderRadius: 4,
                  }}
                >
                  {/* Thumbnail */}
                  <Box
                    component="img"
                    src={item.image}
                    alt={item.title}
                    sx={{
                      width: 80,
                      height: 80,
                      borderRadius: 3,
                      objectFit: "cover",
                      flexShrink: 0,
                    }}
                  />

                  {/* Info */}
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography fontWeight={600} noWrap>
                      {item.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      ${item.price.toFixed(2)} each
                    </Typography>

                    {/* Quantity Controls */}
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mt: 1,
                      }}
                    >
                      <IconButton
                        size="small"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        aria-label="Decrease quantity"
                      >
                        <Remove fontSize="small" />
                      </IconButton>
                      <Typography
                        fontWeight={600}
                        sx={{ minWidth: 24, textAlign: "center" }}
                      >
                        {item.quantity}
                      </Typography>
                      <IconButton
                        size="small"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        aria-label="Increase quantity"
                      >
                        <Add fontSize="small" />
                      </IconButton>
                    </Box>
                  </Box>

                  {/* Subtotal + Remove */}
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-end",
                      gap: 1,
                    }}
                  >
                    <Typography fontWeight={700} color="primary">
                      ${(item.price * item.quantity).toFixed(2)}
                    </Typography>
                    <IconButton
                      onClick={() => handleRemove(item)}
                      aria-label="Remove item"
                      color="error"
                      size="small"
                    >
                      <Delete fontSize="small" />
                    </IconButton>
                  </Box>
                </Paper>
              ))}
            </AnimatePresence>
          </Stack>

          {/* ─── Order Summary ──────────────────── */}
          <Paper
            elevation={2}
            sx={{
              width: { lg: 300 },
              p: 3,
              borderRadius: 4,
              alignSelf: "flex-start",
              position: { lg: "sticky" },
              top: { lg: 96 },
            }}
          >
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Order Summary
            </Typography>

            <Box
              sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}
            >
              <Typography variant="body2" color="text.secondary">
                Items ({cart.reduce((s, i) => s + i.quantity, 0)})
              </Typography>
              <Typography variant="body2">${cartTotal.toFixed(2)}</Typography>
            </Box>

            <Box
              sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}
            >
              <Typography variant="body2" color="text.secondary">
                Shipping
              </Typography>
              <Typography variant="body2" color="success.main" fontWeight={600}>
                Free
              </Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography variant="h6" fontWeight={700}>
                Total
              </Typography>
              <Typography variant="h6" fontWeight={700}>
                ${cartTotal.toFixed(2)}
              </Typography>
            </Box>

            <Button
              component={motion.button}
              whileTap={{ scale: 0.95 }}
              variant="contained"
              fullWidth
              size="large"
              sx={{ mt: 3 }}
              onClick={() =>
                toast.success("Order placed successfully! 🎉", {
                  style: {
                    borderRadius: "12px",
                    background: "#333",
                    color: "#fff",
                  },
                })
              }
            >
              Checkout
            </Button>
          </Paper>
        </Box>
      )}
    </Container>
  );
};

export default Cart;
