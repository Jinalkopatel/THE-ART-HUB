
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

import {
  Heart,
  ShoppingCart,
  Star,
  ArrowLeft,
  Minus,
  Plus,
} from "lucide-react";

import products from "../data/products";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    addToCart,
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
  } = useCart();

  const [quantity, setQuantity] = useState(1);

  // FIND PRODUCT
  const product = products.find(
    (item) => String(item.id) === String(id)
  );

  // PRODUCT NOT FOUND
  if (!product) {
    return (
      <div className="min-h-screen bg-[#faf7f2] flex flex-col items-center justify-center px-4">
        <h2 className="text-2xl font-bold text-[#75472e]">
          Product Not Found
        </h2>

        <p className="text-gray-500 mt-2">
          Sorry, this product is not available.
        </p>

        <button
          onClick={() => navigate("/Shop")}
          className="mt-4 bg-[#75472e] text-white px-6 py-3 rounded-lg"
        >
          Back to Shop
        </button>
      </div>
    );
  }

  // CHECK WISHLIST
  const isWishlisted = wishlistItems?.some(
    (item) => String(item.id) === String(product.id)
  );

  // TOGGLE WISHLIST
  const handleWishlist = () => {
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  // ADD TO CART ONLY
  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  // BUY NOW - DIRECT CHECKOUT
  const handleBuyNow = () => {
    navigate("/checkout", {
      state: {
        product: { ...product },
        quantity: quantity,
        checkoutMode: "buyNow",
      },
    });
  };

  // RATING
  const rating = Number(product.rating ?? product.rate ?? 0);

  return (
    <div className="min-h-screen bg-[#faf7f2] py-10 px-4 md:px-10">
      <div className="max-w-6xl mx-auto">

        {/* BACK BUTTON */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[#75472e] mb-8 hover:underline"
        >
          <ArrowLeft size={20} />
          Back
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white rounded-2xl p-5 md:p-8 shadow-sm">

          {/* PRODUCT IMAGE */}
          <div className="relative">
            <img
              src={product.image}
              alt={product.title || product.name}
              className="w-full h-350px md:h-480px object-cover rounded-xl"
            />

            <button
              onClick={handleWishlist}
              className="absolute top-4 right-4 bg-white p-3 rounded-full shadow-md hover:scale-110 transition"
              aria-label="Toggle wishlist"
            >
              <Heart
                size={25}
                fill={isWishlisted ? "#E53935" : "none"}
                color={isWishlisted ? "#E53935" : "#75472e"}
              />
            </button>
          </div>

          {/* PRODUCT INFORMATION */}
          <div className="flex flex-col justify-center">

            <p className="text-sm uppercase tracking-widest text-[#a65320] mb-3">
              {product.category}
            </p>

            <h1 className="text-3xl md:text-4xl font-bold text-[#75472e]">
              {product.title || product.name}
            </h1>

            {/* RATING */}
            <div className="flex items-center gap-2 mt-4">
              <div className="flex text-yellow-500">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={18}
                    fill={
                      star <= Math.round(rating)
                        ? "currentColor"
                        : "none"
                    }
                  />
                ))}
              </div>

              <span className="text-gray-500 text-sm">
                {rating > 0 ? rating : "No rating"}
              </span>
            </div>

            {/* PRICE */}
            <p className="text-3xl font-bold text-[#a65320] mt-6">
              ₹{product.price}
            </p>

            {/* DESCRIPTION */}
            <div className="mt-6">
              <h3 className="font-semibold text-[#75472e] text-lg">
                Product Description
              </h3>

              <p className="text-gray-600 mt-2 leading-7">
                {product.description ||
                  "Beautiful handmade product crafted with care. Perfect for your home and gifting."}
              </p>
            </div>

            {/* SUBCATEGORY */}
            {product.subCategory && (
              <p className="mt-4 text-sm text-gray-500">
                Subcategory: {product.subCategory}
              </p>
            )}

            {/* QUANTITY */}
            <div className="mt-7">
              <p className="font-semibold text-[#75472e] mb-3">
                Quantity
              </p>

              <div className="flex items-center border border-[#d6c5b8] w-fit rounded-lg">
                <button
                  onClick={() =>
                    setQuantity((prev) => Math.max(1, prev - 1))
                  }
                  className="p-3 hover:bg-[#faf7f2]"
                >
                  <Minus size={18} />
                </button>

                <span className="px-5 font-semibold">
                  {quantity}
                </span>

                <button
                  onClick={() =>
                    setQuantity((prev) => prev + 1)
                  }
                  className="p-3 hover:bg-[#faf7f2]"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>

            {/* TOTAL PRICE */}
            <p className="mt-4 text-gray-700">
              Total: <b>₹{product.price * quantity}</b>
            </p>

            {/* CART BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-3 mt-7">

              <button
                onClick={handleAddToCart}
                className="flex-1 flex justify-center items-center gap-2 bg-[#75472e] text-white py-3 rounded-lg hover:bg-[#5d3825] transition"
              >
                <ShoppingCart size={20} />
                Add to Cart
              </button>

              <button
                onClick={handleBuyNow}
                className="flex-1 flex justify-center items-center gap-2 bg-[#a65320] text-white py-3 rounded-lg hover:bg-[#783d1e] transition"
              >
                Buy Now
              </button>

            </div>

            {/* WISHLIST BUTTON */}
            <button
              onClick={handleWishlist}
              className="flex items-center justify-center gap-2 mt-4 border border-[#75472e] text-[#75472e] py-3 rounded-lg hover:bg-[#faf7f2] transition"
            >
              <Heart
                size={19}
                fill={isWishlisted ? "#E53935" : "none"}
                color={isWishlisted ? "#E53935" : "currentColor"}
              />

              {isWishlisted
                ? "Remove from Wishlist"
                : "Add to Wishlist"}
            </button>

            <p className="text-gray-500 text-sm mt-5 text-center">
              Create • Decorate • Gift
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}
