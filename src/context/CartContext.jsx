/**
 * CartContext.jsx — Global cart & theme state using React Context API.
 *
 * Provides:
 *  • cart[]          – array of cart items (each with quantity)
 *  • addToCart()     – add a product (or increment quantity)
 *  • removeFromCart()– remove an item entirely
 *  • updateQuantity()– set a specific quantity for an item
 *  • cartCount       – total number of items in the cart
 *  • cartTotal       – total price of all items
 *  • darkMode        – boolean for dark/light theme
 *  • toggleDarkMode()– switch theme
 */

import { createContext, useContext, useState, useEffect } from "react";

// Create the context
const CartContext = createContext();

/**
 * Custom hook to consume the CartContext.
 * Must be used inside <CartProvider>.
 */
export const useCart = () => useContext(CartContext);

/**
 * CartProvider wraps the app and provides cart + theme state.
 */
export const CartProvider = ({ children }) => {
  // ─── Cart State ─────────────────────────────────────────────
  const [cart, setCart] = useState([]);

  // ─── Dark Mode State (persisted in localStorage) ───────────
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem("darkMode");
    return stored ? JSON.parse(stored) : false;
  });

  // Persist dark mode preference in localStorage
  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  /** Toggle dark / light mode */
  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  // ─── Cart Actions ──────────────────────────────────────────

  /** Add a product to the cart (increments qty if already present) */
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        // Increment quantity
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      // New item
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  /** Remove an item from the cart entirely */
  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  /** Set the quantity of a specific cart item */
  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity } : item,
      ),
    );
  };

  // ─── Derived Values ────────────────────────────────────────

  /** Total number of individual items in the cart */
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  /** Total price of all cart items */
  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  // ─── Context Value ─────────────────────────────────────────
  const value = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    cartCount,
    cartTotal,
    darkMode,
    toggleDarkMode,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartContext;
