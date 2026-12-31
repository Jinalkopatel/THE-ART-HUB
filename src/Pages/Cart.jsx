
import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Cart() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    subtotal,
  } = useCart();

  const navigate = useNavigate();

  const shipping = subtotal > 0 ? 50 : 0;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-[#faf7f2] px-4 sm:px-6 md:px-10 lg:px-14 py-8 sm:py-10">

      <div className="text-center mb-10">
        <p className="text-sm tracking-[3px] uppercase text-[#a65320] mb-3">
          Your Shopping Journey
        </p>

        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#60371f]">
          My Shopping Cart 🛒
        </h1>

        <p className="text-gray-500 mt-3">
          Your favorite handmade creations are waiting for you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* LEFT SIDE */}
        <div className="lg:col-span-2">

          <div className="bg-white rounded-2xl shadow-sm p-4 sm:p-6">

            <div className="flex justify-between items-center border-b border-[#eadfd5] pb-4 mb-3">
              <h2 className="text-xl font-semibold text-[#60371f]">
                Cart Items
              </h2>

              <span className="text-gray-500 text-sm">
                {cartItems.length} Products
              </span>
            </div>

            {cartItems.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-5xl mb-4">🛒</p>

                <h3 className="text-xl font-semibold text-[#60371f]">
                  Your cart is empty
                </h3>

                <p className="text-gray-500 mt-2">
                  Add some beautiful handmade products!
                </p>

                <Link
                  to="/Shop"
                  className="inline-block mt-5 bg-[#a65320] text-white px-6 py-3 rounded-lg"
                >
                  Continue Shopping
                </Link>
              </div>
            ) : (
              <>
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col sm:flex-row gap-4 py-5 border-b border-[#eee5dc] last:border-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name || item.title}
                      className="w-full h-48 sm:w-28 sm:h-28 object-cover rounded-xl bg-[#f1e8df]"
                    />

                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[#a65320]">
                        {item.category}
                      </p>

                      <h3 className="text-lg font-semibold text-[#60371f] mt-1">
                        {item.name || item.title}
                      </h3>

                      <p className="text-lg font-bold text-[#a65320] mt-2">
                        ₹{item.price}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 mt-4">
                        <button
                          onClick={() => decreaseQuantity(item.id)}
                          className="w-8 h-8 border border-[#d9bda9] rounded hover:bg-[#faf0e8]"
                        >
                          -
                        </button>

                        <span className="font-semibold">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() => increaseQuantity(item.id)}
                          className="w-8 h-8 border border-[#d9bda9] rounded hover:bg-[#faf0e8]"
                        >
                          +
                        </button>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-sm text-red-500 sm:ml-auto hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    <div className="flex sm:block justify-between items-center sm:text-right pt-2 sm:pt-0">
                      <p className="text-xs text-gray-500">Item Total</p>

                      <p className="font-bold text-[#60371f] mt-1">
                        ₹{item.price * item.quantity}
                      </p>
                    </div>
                  </div>
                ))}

                <button
                  onClick={clearCart}
                  className="text-sm text-red-500 mt-5 hover:underline"
                >
                  Clear Cart
                </button>
              </>
            )}
          </div>

          <Link
            to="/Shop"
            className="inline-block mt-6 text-[#a65320] font-semibold hover:underline"
          >
            ← Continue Shopping
          </Link>
        </div>

        {/* RIGHT SIDE */}
        <div>
          <div className="bg-white rounded-2xl shadow-sm p-5 sm:p-6 lg:sticky lg:top-24">

            <h2 className="text-xl font-bold text-[#60371f] border-b border-[#eadfd5] pb-4">
              Order Summary
            </h2>

            <div className="flex justify-between mt-6 text-gray-600">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="flex justify-between mt-4 text-gray-600">
              <span>Shipping</span>
              <span>₹{shipping}</span>
            </div>

            <div className="border-t border-[#eadfd5] mt-6 pt-5">
              <div className="flex justify-between text-lg font-bold text-[#60371f]">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                navigate("/checkout", { state: { checkoutMode: "cart" } })
              }
              disabled={cartItems.length === 0}
              className="w-full mt-7 bg-[#a65320] text-white py-3 rounded-lg font-semibold hover:bg-[#783d1e] transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Proceed to Checkout →
            </button>

            <p className="text-center text-xs text-gray-400 mt-5">
              ♡ Thank you for supporting handmade art.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Cart;
