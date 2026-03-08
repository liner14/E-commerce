/**
 * FilterMenu.jsx — Category filter + Sort controls.
 *
 * Props:
 *  • categories      – array of category strings (includes "All")
 *  • activeCategory  – currently selected category
 *  • onCategoryChange– callback when a category is clicked
 *  • sortOption      – current sort key
 *  • onSortChange    – callback when sort changes
 *
 * Built with MUI Chip, FormControl, Select, MenuItem.
 */

import { Box, Chip, FormControl, Select, MenuItem } from "@mui/material";

const FilterMenu = ({
  categories,
  activeCategory,
  onCategoryChange,
  sortOption,
  onSortChange,
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        alignItems: { sm: "center" },
        gap: 2,
      }}
    >
      {/* ─── Category Chips ──────────────────────── */}
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
        {categories.map((cat) => (
          <Chip
            key={cat}
            label={cat}
            onClick={() => onCategoryChange(cat)}
            color={activeCategory === cat ? "primary" : "default"}
            variant={activeCategory === cat ? "filled" : "outlined"}
            sx={{ cursor: "pointer" }}
          />
        ))}
      </Box>

      {/* ─── Sort Dropdown ───────────────────────── */}
      <FormControl size="small" sx={{ minWidth: 180 }}>
        <Select
          value={sortOption}
          onChange={(e) => onSortChange(e.target.value)}
          displayEmpty
          sx={{ borderRadius: 3 }}
        >
          <MenuItem value="default">Sort by</MenuItem>
          <MenuItem value="price-asc">Price: Low → High</MenuItem>
          <MenuItem value="price-desc">Price: High → Low</MenuItem>
          <MenuItem value="rating">Rating: Best First</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
};

export default FilterMenu;
