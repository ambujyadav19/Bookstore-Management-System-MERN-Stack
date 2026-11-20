import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('bookstore_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('bookstore_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (book, quantity = 1) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item._id === book._id);
      if (existing) {
        return prevCart.map((item) =>
          item._id === book._id
            ? { ...item, quantity: Math.min(book.stock, item.quantity + quantity) }
            : item
        );
      } else {
        return [
          ...prevCart,
          {
            _id: book._id,
            title: book.title,
            author: book.author,
            price: book.price,
            image: book.image,
            genre: book.genre,
            stock: book.stock,
            quantity: Math.min(book.stock, quantity),
          },
        ];
      }
    });
  };

  const updateQuantity = (bookId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(bookId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item._id === bookId
          ? { ...item, quantity: Math.min(item.stock, newQuantity) }
          : item
      )
    );
  };

  const removeFromCart = (bookId) => {
    setCart((prev) => prev.filter((item) => item._id !== bookId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 4.99;
  const totalPrice = Math.round((subtotal + shipping) * 100) / 100;

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalItems,
        subtotal: Math.round(subtotal * 100) / 100,
        shipping,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
