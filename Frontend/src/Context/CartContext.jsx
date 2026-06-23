import React, { createContext, useContext, useState } from 'react';

// 1. Context Engine Object Initialize kiya
const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]); // Array to store products
  const [isCartOpen, setIsCartOpen] = useState(false); // Controls right-side slide overlay


  const addToCart = (product) => {
    setCartItems((prevItems) => {
      // Check if the product already exists in the cart
      const isExist = prevItems.find((item) => item._id === product._id);

      if (isExist) {
        // Agar pehle se hai: Toh duplicate row banane ki bajaye quantity status +1 kar do
        return prevItems.map((item) =>
          item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      // Agar pehle se nahi hai: Toh naya array banakar naya product aur 'quantity: 1' inject kar do
      return [...prevItems, { ...product, quantity: 1 }];
    });

    // UX Logic: Add to cart click hote hi right-side slide drawer automatic open ho jaye
    setIsCartOpen(true);
  };

  const updateQuantity = (id, change) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item._id === id ? { ...item, quantity: item.quantity + change } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item._id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider value={{ cartItems, isCartOpen, setIsCartOpen, addToCart, updateQuantity, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

// Custom Helper hook for instant usage
export const useCart = () => useContext(CartContext);