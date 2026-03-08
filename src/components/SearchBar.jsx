/**
 * SearchBar.jsx — Search input with live filtering.
 *
 * Accepts a `searchQuery` value and an `onSearch` callback
 * so the parent (Home page) controls the filter state.
 * Built with MUI TextField and InputAdornment.
 */

import { TextField, InputAdornment } from "@mui/material";
import { Search } from "@mui/icons-material";

const SearchBar = ({ searchQuery, onSearch }) => {
  return (
    <TextField
      size="small"
      variant="outlined"
      placeholder="Search products…"
      value={searchQuery}
      onChange={(e) => onSearch(e.target.value)}
      sx={{ width: { xs: "100%", md: 360 } }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <Search color="action" />
          </InputAdornment>
        ),
        sx: { borderRadius: 3 },
      }}
    />
  );
};

export default SearchBar;
