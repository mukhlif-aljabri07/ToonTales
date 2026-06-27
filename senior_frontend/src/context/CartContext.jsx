import { createContext, useContext, useState } from "react";

// Create Context
const CartContext = createContext();

// Custom hook for easier usage
export const useCart = () => useContext(CartContext);

// Provider component
export const CartProvider = ({ children }) => {
const [cartItems, setCartItems] = useState([
  {
    id: 1,
    title: "Bedtime Story",
    price: 19.99,
    quantity: 1,
    cover: "https://picsum.photos/120/160?random=1",
    customization: { childName: "Alice", photo: "https://picsum.photos/50/50?random=101" }
  },
  {
    id: 2,
    title: "Magic Adventure",
    price: 24.99,
    quantity: 2,
    cover: "https://picsum.photos/120/160?random=2",
    customization: { childName: "Bob", photo: "https://picsum.photos/50/50?random=102" }
  }
]);

  // Add book to cart
  const addToCart = (book) => {
    // Check if same book with same customization exists
    const existingIndex = cartItems.findIndex(
      (item) =>
        item.id === book.id &&
        JSON.stringify(item.customization) === JSON.stringify(book.customization)
    );

    if (existingIndex >= 0) {
      // Increase quantity
      const newItems = [...cartItems];
      newItems[existingIndex].quantity += book.quantity;
      setCartItems(newItems);
    } else {
      setCartItems([...cartItems, book]);
    }
  };

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const shipping = cartItems.length > 0 ? 4.99 : 0;
  const total = subtotal + shipping;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        subtotal,
        shipping,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
