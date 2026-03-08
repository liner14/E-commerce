/**
 * ProductCard.jsx — Single product display card.
 *
 * Features:
 *  • Framer Motion fade-in + hover scale animation
 *  • Product image, title, price, star rating
 *  • "Add to Cart" button with toast notification
 *  • Click card to open product detail modal
 *  • Loading skeleton variant
 *  • Built with MUI Card, CardMedia, CardContent, Rating, Skeleton, Button, Chip
 */

import { motion } from "framer-motion";
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Rating,
  Chip,
  Box,
  Skeleton,
} from "@mui/material";
import { ShoppingCart } from "@mui/icons-material";
import toast from "react-hot-toast";
import { useCart } from "../context/CartContext";

/**
 * Skeleton loader — displayed while products are "loading".
 */
export const ProductCardSkeleton = () => (
  <Card elevation={2}>
    <Skeleton variant="rectangular" height={220} animation="wave" />
    <CardContent>
      <Skeleton variant="text" width="75%" height={28} />
      <Skeleton variant="text" width="50%" height={20} sx={{ mt: 1 }} />
      <Skeleton
        variant="rectangular"
        height={40}
        sx={{ mt: 2, borderRadius: 2 }}
      />
    </CardContent>
  </Card>
);

/**
 * Card animation variants for Framer Motion stagger effect.
 */
const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.4, ease: "easeOut" },
  }),
};

const ProductCard = ({ product, index, onOpenModal }) => {
  const { addToCart } = useCart();

  /** Handle adding item and showing a toast */
  const handleAddToCart = (e) => {
    e.stopPropagation(); // prevent opening modal
    addToCart(product);
    toast.success(`${product.title} added to cart!`, {
      icon: "🛒",
      style: {
        borderRadius: "12px",
        background: "#333",
        color: "#fff",
      },
    });
  };

  return (
    <Card
      component={motion.div}
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ scale: 1.03, boxShadow: "0 8px 30px rgba(0,0,0,0.12)" }}
      onClick={() => onOpenModal(product)}
      elevation={2}
      sx={{
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        overflow: "hidden",
        transition: "box-shadow 0.3s",
      }}
    >
      {/* ─── Product Image ─────────────────────── */}
      <Box sx={{ position: "relative", overflow: "hidden" }}>
        <CardMedia
          component="img"
          height="220"
          image={product.image}
          alt={product.title}
          loading="lazy"
          sx={{
            objectFit: "cover",
            transition: "transform 0.5s",
            "&:hover": { transform: "scale(1.1)" },
          }}
        />
        {/* Category badge */}
        <Chip
          label={product.category}
          color="primary"
          size="small"
          sx={{
            position: "absolute",
            top: 12,
            left: 12,
          }}
        />
      </Box>

      {/* ─── Card Body ─────────────────────────── */}
      <CardContent sx={{ flexGrow: 1, pb: 0 }}>
        {/* Title */}
        <Typography variant="subtitle1" fontWeight={600} noWrap gutterBottom>
          {product.title}
        </Typography>

        {/* Rating */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <Rating
            value={product.rating}
            precision={0.5}
            size="small"
            readOnly
          />
          <Typography variant="caption" color="text.secondary">
            ({product.rating})
          </Typography>
        </Box>
      </CardContent>

      {/* ─── Price + Add to Cart ───────────────── */}
      <CardActions sx={{ px: 2, pb: 2, justifyContent: "space-between" }}>
        <Typography variant="h6" color="primary" fontWeight={700}>
          ${product.price.toFixed(2)}
        </Typography>

        <Button
          component={motion.button}
          whileTap={{ scale: 0.9 }}
          variant="contained"
          size="small"
          startIcon={<ShoppingCart />}
          onClick={handleAddToCart}
        >
          Add
        </Button>
      </CardActions>
    </Card>
  );
};

export default ProductCard;
