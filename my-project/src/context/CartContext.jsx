
import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {

  // CART STATE
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("artHubCart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // WISHLIST STATE
  const [wishlistItems, setWishlistItems] = useState(() => {
    const savedWishlist = localStorage.getItem("artHubWishlist");
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  // SAVE CART
  const saveCart = (updatedCart) => {
    setCartItems(updatedCart);
    localStorage.setItem("artHubCart", JSON.stringify(updatedCart));
  };

  // ADD TO CART
  const addToCart = (product, quantity = 1) => {

    const existingProduct = cartItems.find(
      (item) => String(item.id) === String(product.id)
    );

    let updatedCart;

    if (existingProduct) {
      updatedCart = cartItems.map((item) =>
        String(item.id) === String(product.id)
          ? {
              ...item,
              quantity: (item.quantity || 1) + quantity
            }
          : item
      );
    } else {
      updatedCart = [
        ...cartItems,
        {
          ...product,
          name: product.title || product.name,
          quantity: quantity,
        },
      ];
    }

    saveCart(updatedCart);
  };

  // INCREASE QUANTITY
  const increaseQuantity = (id) => {
    const updatedCart = cartItems.map((item) =>
      String(item.id) === String(id)
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    saveCart(updatedCart);
  };

  // DECREASE QUANTITY
  const decreaseQuantity = (id) => {
    const updatedCart = cartItems
      .map((item) =>
        String(item.id) === String(id)
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    saveCart(updatedCart);
  };

  // REMOVE FROM CART
  const removeFromCart = (id) => {
    const updatedCart = cartItems.filter(
      (item) => String(item.id) !== String(id)
    );

    saveCart(updatedCart);
  };

  // CLEAR CART
  const clearCart = () => {
    saveCart([]);
  };

  // ADD TO WISHLIST
  const addToWishlist = (product) => {

    const exists = wishlistItems.some(
      (item) => String(item.id) === String(product.id)
    );

    if (!exists) {
      const updatedWishlist = [...wishlistItems, product];

      setWishlistItems(updatedWishlist);

      localStorage.setItem(
        "artHubWishlist",
        JSON.stringify(updatedWishlist)
      );
    }
  };

  // REMOVE FROM WISHLIST
  const removeFromWishlist = (id) => {
    const updatedWishlist = wishlistItems.filter(
      (item) => String(item.id) !== String(id)
    );

    setWishlistItems(updatedWishlist);

    localStorage.setItem(
      "artHubWishlist",
      JSON.stringify(updatedWishlist)
    );
  };

  // CLEAR WISHLIST
  const clearWishlist = () => {
    setWishlistItems([]);

    localStorage.setItem(
      "artHubWishlist",
      JSON.stringify([])
    );
  };

  // CART COUNT
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // CART SUBTOTAL
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        // CART
        cartItems,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        subtotal,

        // WISHLIST
        wishlistItems,
        addToWishlist,
        removeFromWishlist,
        clearWishlist,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
