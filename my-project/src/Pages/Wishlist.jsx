import React from "react";
import { useNavigate } from "react-router-dom";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Wishlist() {

  const {
    wishlistItems,
    removeFromWishlist,
    addToCart
  } = useCart();

  const navigate = useNavigate();

  const handleAddToCart = (product) => {
    addToCart(product);
    removeFromWishlist(product.id);
  };

  return (
    <div className="min-h-screen bg-[#faf7f2] py-10 px-4 md:px-10">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl font-bold text-[#75472e]">
          My Wishlist
        </h1>

        <p className="text-gray-500 mt-2 mb-8">
          Your favourite handmade products
        </p>

        {wishlistItems.length === 0 ? (

          <div className="text-center py-20">

            <Heart
              size={65}
              className="mx-auto text-gray-300 mb-4"
            />

            <h2 className="text-2xl font-semibold text-[#75472e]">
              Your Wishlist is Empty
            </h2>

            <p className="text-gray-500 mt-2">
              Add your favourite products here.
            </p>

            <button
              onClick={() => navigate("/Shop")}
              className="mt-6 bg-[#75472e] text-white px-6 py-3 rounded-lg hover:bg-[#4b2b1a] transition"
            >
              Continue Shopping
            </button>

          </div>

        ) : (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">

            {wishlistItems.map((product) => (

              <div
                key={product.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-lg transition duration-300 p-4 h-full flex flex-col"
              >

                {/* PRODUCT IMAGE */}
                <div className="relative">

                  <img
                    src={product.image}
                    alt={product.title || product.name}
                    onClick={() =>
                      navigate(`/product/${product.id}`)
                    }
                    className="w-full h-52 object-cover rounded-lg cursor-pointer"
                  />

                  {/* RED HEART */}
                  <button
                    type="button"
                    onClick={() => removeFromWishlist(product.id)}
                    className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:scale-110 transition"
                    aria-label="Remove from wishlist"
                  >
                    <Heart
                      size={23}
                      fill="#E53935"
                      color="#E53935"
                    />
                  </button>

                </div>

                {/* PRODUCT NAME */}
                <h3 className="text-lg font-semibold text-[#75472e] mt-3 min-h-56px line-clamp-2">
                  {product.title || product.name}
                </h3>

                {/* PRICE */}
                <p className="text-[#a65320] font-bold mt-2 min-h-28px">
                  ₹{product.price}
                </p>

                {/* BUTTONS */}
                <div className="flex items-center gap-2 mt-auto pt-4">

                  <button
                    type="button"
                    onClick={() => handleAddToCart(product)}
                    className="flex-1 h-11 flex items-center justify-center gap-2 bg-[#75472e] text-white rounded-xl text-sm font-medium hover:bg-[#4b2b1a] transition duration-300 whitespace-nowrap"
                  >
                    <ShoppingCart size={17} />
                    <span>Add to Cart</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => removeFromWishlist(product.id)}
                    className="w-11 h-11 flex items-center justify-center border border-red-500 text-red-500 rounded-xl hover:bg-red-50 transition duration-300 shrink-0"
                    aria-label="Remove product"
                  >
                    <Trash2 size={18} />
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}