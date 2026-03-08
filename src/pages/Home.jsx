/**
 * Home.jsx — Main product listing page.
 *
 * Responsibilities:
 *  • Display all products in a responsive MUI Grid
 *  • Filter by category
 *  • Sort by price / rating
 *  • Search by product name
 *  • Show loading skeletons on initial render
 *  • Open ProductModal on card click
 *  • Framer Motion page-transition animation
 */

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { Container, Typography, Box, Grid } from "@mui/material";
import SearchBar from "../components/SearchBar";
import FilterMenu from "../components/FilterMenu";
import ProductCard, { ProductCardSkeleton } from "../components/ProductCard";
import ProductModal from "../components/ProductModal";
import products from "../data/products";

// Available categories (derived from data + an "All" option)
const CATEGORIES = ["All", ...new Set(products.map((p) => p.category))];

/**
 * Page transition variants for Framer Motion.
 */
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

const Home = () => {
  // ─── Local State ──────────────────────────────────────────
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortOption, setSortOption] = useState("default");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // Simulate a brief loading delay (e.g., API fetch)
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // ─── Filtered & Sorted Products (memoised) ───────────────
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // 1. Category filter
    if (activeCategory !== "All") {
      result = result.filter((p) => p.category === activeCategory);
    }

    // 2. Search filter (case-insensitive)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter((p) => p.title.toLowerCase().includes(q));
    }

    // 3. Sort
    switch (sortOption) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break; // keep original order
    }

    return result;
  }, [searchQuery, activeCategory, sortOption]);

  // ─── Render ───────────────────────────────────────────────
  return (
    <Container
      maxWidth="xl"
      component={motion.div}
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      sx={{ py: 4 }}
    >
      {/* ─── Header ──────────────────────────────── */}
      <Box sx={{ textAlign: "center", mb: 4 }}>
        <Typography variant="h4" fontWeight={800} gutterBottom>
          Discover Amazing Products
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Browse our curated collection of the finest products
        </Typography>
      </Box>

      {/* ─── Search + Filters ────────────────────── */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { md: "center" },
          justifyContent: "space-between",
          gap: 2,
          mb: 4,
        }}
      >
        <SearchBar searchQuery={searchQuery} onSearch={setSearchQuery} />
        <FilterMenu
          categories={CATEGORIES}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          sortOption={sortOption}
          onSortChange={setSortOption}
        />
      </Box>

      {/* ─── Product Grid / Skeletons ────────────── */}
      {loading ? (
        <Grid container spacing={3}>
          {Array.from({ length: 8 }).map((_, i) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={i}>
              <ProductCardSkeleton />
            </Grid>
          ))}
        </Grid>
      ) : filteredProducts.length > 0 ? (
        <Grid container spacing={3}>
          {filteredProducts.map((product, i) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
              <ProductCard
                product={product}
                index={i}
                onOpenModal={setSelectedProduct}
              />
            </Grid>
          ))}
        </Grid>
      ) : (
        /* No results message */
        <Box sx={{ textAlign: "center", py: 10 }}>
          <Typography variant="h5" color="text.disabled">
            No products found 😕
          </Typography>
          <Typography variant="body2" color="text.disabled" sx={{ mt: 1 }}>
            Try a different search term or category.
          </Typography>
        </Box>
      )}

      {/* ─── Product Detail Modal ────────────────── */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </Container>
  );
};

export default Home;
