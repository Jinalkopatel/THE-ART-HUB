
import React from "react";
import {
  Heart,
  ShoppingBag,
} from "lucide-react";

import {
  useSearchParams,
  useNavigate,
} from "react-router-dom";

import products from "../data/products";
import { useCart } from "../context/CartContext";

export default function CategoryProducts() {

  const navigate = useNavigate();

  const [searchParams] = useSearchParams();

  const selectedCategory = searchParams.get("category");

  const {
    addToCart,
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
  } = useCart();

  // FILTER PRODUCTS
  const filteredProducts = products.filter((product) => {
    return product.category === selectedCategory;
  });

  // CHECK WISHLIST
  const isWishlisted = (productId) => {
    return wishlistItems.some(
      (item) => String(item.id) === String(productId)
    );
  };

  // WISHLIST TOGGLE
  const handleWishlist = (product) => {
    if (isWishlisted(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  // ADD TO CART
  const handleAddToCart = (product) => {
    addToCart(product);
  };

  // BUY NOW - DIRECT CHECKOUT
  const buyNow = (product) => {
    navigate("/checkout", {
      state: {
        product: { ...product },
        quantity: 1,
        checkoutMode: "buyNow",
      },
    });
  };

  // PRODUCT DETAILS
  const openProductDetails = (productId) => {
    navigate(`/product/${productId}`);
  };

  return (
    <div className="min-h-screen bg-[#faf7f0] p-4 sm:p-6">

      <h1 className="text-2xl font-bold text-[#75472e] mb-6">
        {selectedCategory || "All Products"}
      </h1>

      {filteredProducts.length > 0 ? (

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 items-stretch auto-rows-fr">

          {filteredProducts.map((product) => (

            <div
              key={product.id}
              className="group min-w-0 h-full flex flex-col overflow-hidden rounded-xl sm:rounded-2xl border border-[#eee4d8] bg-white transition duration-300 hover:shadow-xl"
            >

              {/* PRODUCT IMAGE */}

              <div className="relative h-32 sm:h-48 md:h-56 lg:h-64 shrink-0 overflow-hidden bg-[#eee5d7]">

                <img
                  src={product.image}
                  alt={product.title}
                  loading="lazy"
                  onClick={() => openProductDetails(product.id)}
                  className="h-full w-full object-cover cursor-pointer transition duration-500 group-hover:scale-110"
                />

                {/* WISHLIST BUTTON */}

                <button
                  type="button"
                  onClick={() => handleWishlist(product)}
                  className="absolute right-2 top-2 sm:right-3 sm:top-3 rounded-full bg-white p-1.5 sm:p-2 text-[#76543c] shadow transition hover:bg-[#6f4e37] hover:text-white"
                  aria-label="Toggle wishlist"
                >
                  <Heart
                    size={16}
                    fill={
                      isWishlisted(product.id)
                        ? "currentColor"
                        : "none"
                    }
                    className={
                      isWishlisted(product.id)
                        ? "text-red-500"
                        : ""
                    }
                  />
                </button>

              </div>

              {/* PRODUCT DETAILS */}

              <div className="p-2 sm:p-4 flex flex-col flex-1">

                <p className="text-[9px] sm:text-xs uppercase tracking-wider text-[#a18469]">
                  {product.category}
                </p>

                <h2
                  onClick={() => openProductDetails(product.id)}
                  className="font-bold text-sm sm:text-base mt-2 cursor-pointer hover:text-[#a65320] line-clamp-2 min-h-40px sm:min-h-48px"
                >
                  {product.title}
                </h2>

                {/* RATING */}

                <div className="mt-2 flex items-center gap-1 text-[#c28b42]">

                  <span className="text-xs sm:text-sm text-[#927e6d]">
                    ⭐ {product.rate || product.rating || 0}
                  </span>

                </div>

                {/* PRICE */}

                <div className="mt-3">

                  <span className="text-base sm:text-lg md:text-xl font-bold text-[#6f4e37]">
                    ₹{product.price}
                  </span>

                </div>

                {/* SUBCATEGORY */}

                <p className="mt-2 text-xs text-[#927e6d] line-clamp-1">
                  {product.subCategory}
                </p>

                {/* CART BUTTONS */}

                <div className="mt-auto pt-4 grid grid-cols-2 gap-2 w-full">

                  <button
                    type="button"
                    onClick={() => handleAddToCart(product)}
                    className="w-full min-w-0 h-10 flex items-center justify-center gap-1 rounded-xl bg-[#6f4e37] text-white px-1 sm:px-2 text-[10px] sm:text-xs md:text-sm font-medium hover:bg-[#49372b] transition duration-300 whitespace-nowrap"
                  >
                    <ShoppingBag size={15} />
                    Add to Cart
                  </button>

                  <button
                    type="button"
                    onClick={() => buyNow(product)}
                    className="w-full min-w-0 h-10 flex items-center justify-center rounded-xl bg-amber-600 text-amber-50 px-1 sm:px-2 text-[10px] sm:text-xs md:text-sm font-medium hover:bg-amber-700 transition duration-300 whitespace-nowrap"
                  >
                    Buy Now
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      ) : (

        <p className="text-gray-600">
          No Products Found!
        </p>

      )}

    </div>
  );
}
