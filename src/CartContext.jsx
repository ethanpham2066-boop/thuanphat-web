import { createContext, useContext, useState, useEffect, useMemo } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'tp_cart';

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
};

const same = (a, id, size, color) => a.id === id && a.size === size && a.color === color;

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      /* bỏ qua nếu localStorage bị chặn hoặc đầy */
    }
  }, [cartItems]);

  const addToCart = (product, size, color, quantity = 1) =>
    setCartItems((prev) =>
      prev.some((i) => same(i, product.id, size, color))
        ? prev.map((i) =>
            same(i, product.id, size, color) ? { ...i, quantity: i.quantity + quantity } : i
          )
        : [...prev, { ...product, size, color, quantity }]
    );

  const removeFromCart = (id, size, color) =>
    setCartItems((prev) => prev.filter((i) => !same(i, id, size, color)));

  const updateQuantity = (id, size, color, quantity) =>
    quantity <= 0
      ? removeFromCart(id, size, color)
      : setCartItems((prev) =>
          prev.map((i) => (same(i, id, size, color) ? { ...i, quantity } : i))
        );

  const clearCart = () => setCartItems([]);

  const value = useMemo(
    () => ({
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartTotal: cartItems.reduce((t, i) => t + i.price * i.quantity, 0),
      cartCount: cartItems.reduce((c, i) => c + i.quantity, 0),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cartItems]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart phải được dùng bên trong <CartProvider>');
  return ctx;
}
