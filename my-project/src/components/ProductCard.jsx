
import React from "react";
import { useNavigate } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {

  const navigate = useNavigate();

  const {
    addToCart,
    wishlistItems,
    addToWishlist,
    removeFromWishlist
  } = useCart();

  // CHECK WISHLIST
  const isWishlisted = wishlistItems.some(
    (item) => String(item.id) === String(product.id)
  );

  // ADD / REMOVE WISHLIST
  const handleWishlist = () => {
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  // ADD TO CART ONLY
  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
  };

  // BUY NOW - DIRECT CHECKOUT ONLY
  const handleBuyNow = (e) => {
    e.stopPropagation();

    navigate("/checkout", {
      state: {
        product: { ...product },
        quantity: 1,
        checkoutMode: "buyNow",
      },
    });
  };

  return (

    <div className="bg-white rounded-xl shadow-sm p-4 relative flex flex-col h-full min-h-420px hover:shadow-lg transition duration-300">

      {/* WISHLIST */}
      <button
        type="button"
        onClick={handleWishlist}
        className="absolute top-6 right-6 bg-white p-2 rounded-full shadow z-10 hover:scale-110 transition"
        aria-label="Toggle wishlist"
      >
        <Heart
          size={23}
          fill={isWishlisted ? "#E53935" : "none"}
          color={isWishlisted ? "#E53935" : "#75472e"}
        />
      </button>

      {/* PRODUCT IMAGE */}
      <img
        src={product.image}
        alt={product.title || product.name}
        onClick={() => navigate(`/product/${product.id}`)}
        className="w-full h-52 object-cover rounded-lg cursor-pointer"
      />

      {/* PRODUCT DETAILS */}
      <div className="flex flex-col">

        <h3
          onClick={() => navigate(`/product/${product.id}`)}
          className="text-lg font-semibold text-[#75472e] mt-3 cursor-pointer line-clamp-2 min-h-56px"
        >
          {product.title || product.name}
        </h3>

        <p className="text-[#a65320] font-bold text-xl mt-2">
          ₹{product.price}
        </p>

        <p className="text-sm text-gray-500 mt-2">
          {product.category}
        </p>

      </div>

      {/* BUTTONS */}
      <div className="mt-auto pt-4 grid grid-cols-2 gap-2 w-full">

        {/* ADD TO CART */}
        <button
          type="button"
          onClick={handleAddToCart}
          className="w-full min-w-0 h-10 flex items-center justify-center gap-1 rounded-xl bg-[#6f4e37] text-white px-1 sm:px-2 text-[10px] sm:text-xs md:text-sm font-medium hover:bg-[#49372b] transition duration-300 whitespace-nowrap"
        >
          <ShoppingBag size={15} />
          Add to Cart
        </button>

        {/* BUY NOW */}
        <button
          type="button"
          onClick={handleBuyNow}
          className="w-full h-10 bg-[#a65320] text-white rounded-xl font-medium hover:bg-[#783d1e] transition"
        >
          Buy Now
        </button>

      </div>

    </div>
  );
}
