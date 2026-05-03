import React, { createContext, useState, useContext } from 'react';
import api from '../services/api';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [cartTotal, setCartTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchCart = async () => {
    setLoading(true);
    const response = await api.get('/cart');

    const data = response.data.data || {};

    setCartItems(data.items || []);
    setCartTotal(data.total || 0);

    setLoading(false);
  };

  const addToCart = async (productId, quantity = 1) => {
    const response = await api.post('/cart/items', {
      product_id: productId,
      quantity: quantity,
    });

    const data = response.data.data || {};

    setCartItems(data.items || []);
    setCartTotal(data.total || 0);

    return response.data;
  };

  const updateCartItem = async (itemId, quantity) => {
    const response = await api.post(`/cart/items/${itemId}`, {
      quantity: quantity,
    });

    const data = response.data.data || {};

    setCartItems(data.items || []);
    setCartTotal(data.total || 0);
  };

  const removeFromCart = async (itemId) => {
    await api.delete(`/cart/items/${itemId}`);

    // best practice → re-fetch instead of manual mutation
    await fetchCart();
  };

  const clearCart = () => {
    setCartItems([]);
    setCartTotal(0);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartTotal,
        loading,
        fetchCart,
        addToCart,
        updateCartItem,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);