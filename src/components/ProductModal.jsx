/**
 * ProductModal.jsx — Product detail modal overlay.
 *
 * Displays full product information with an "Add to Cart" action.
 * Uses Framer Motion AnimatePresence for enter / exit animations.
 * Built with MUI Dialog, DialogContent, Rating, Button, Chip, IconButton.
 */

import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogContent,
  Typography,
  Button,
  Rating,
  Chip,
  IconButton,
  Box,
} from "@mui/material";
import { Close, ShoppingCart } from "@mui/icons-material";
import toast from "react-hot-toast";
import { useCart } from "../context/CartContext";

const ProductModal = ({ product, onClose }) => {
  const { addToCart } = useCart();

  if (!product) return null;

  const handleAdd = () => {
    addToCart(product);
    toast.success(`${product.title} added to cart!`, {
      icon: "🛒",
      style: { borderRadius: "12px", background: "#333", color: "#fff" },
    });
    onClose();
  };

  return (
    <Dialog
      open={!!product}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: { borderRadius: 4, overflow: "hidden" },
      }}
    >
      {/* Close button */}
      <IconButton
        onClick={onClose}
        aria-label="Close modal"
        sx={{
          position: "absolute",
          top: 8,
          right: 8,
          zIndex: 1,
          bgcolor: "background.paper",
          "&:hover": { bgcolor: "action.hover" },
        }}
      >
        <Close />
      </IconButton>

      {/* Image */}
      <Box
        component="img"
        src={product.image}
        alt={product.title}
        sx={{ width: "100%", height: 280, objectFit: "cover" }}
      />

      {/* Body */}
      <DialogContent sx={{ p: 3 }}>
        <Chip
          label={product.category}
          color="primary"
          size="small"
          sx={{ mb: 1 }}
        />

        <Typography variant="h5" fontWeight={700} gutterBottom>
          {product.title}
        </Typography>

        {/* Rating */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
          <Rating
            value={product.rating}
            precision={0.5}
            size="small"
            readOnly
          />
          <Typography variant="body2" color="text.secondary">
            {product.rating} / 5
          </Typography>
        </Box>

        {/* Description */}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ lineHeight: 1.7 }}
        >
          {product.description}
        </Typography>

        {/* Price + CTA */}
        <Box
          sx={{
            mt: 3,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography variant="h5" color="primary" fontWeight={700}>
            ${product.price.toFixed(2)}
          </Typography>

          <Button
            component={motion.button}
            whileTap={{ scale: 0.9 }}
            variant="contained"
            startIcon={<ShoppingCart />}
            onClick={handleAdd}
            size="large"
          >
            Add to Cart
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default ProductModal;
