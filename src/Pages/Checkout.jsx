
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  MapPin,
  CreditCard,
  Truck,
  ShieldCheck,
  ShoppingBag,
  CheckCircle,
  ArrowRight,
  Package,
  Lock,
} from "lucide-react";

import { useCart } from "../context/CartContext";

export default function Checkout() {

  const location = useLocation();
  const navigate = useNavigate();

  const { cartItems } = useCart();

  // CHECKOUT MODE
  const isBuyNow = location.state?.checkoutMode === "buyNow";

  // BUY NOW PRODUCT
  const buyNowProduct = isBuyNow ? location.state?.product : null;

  // BUY NOW QUANTITY
  const buyNowQuantity = Math.max(1, Number(location.state?.quantity) || 1);

  // CHECKOUT ITEMS
  const checkoutItems = isBuyNow
    ? buyNowProduct
      ? [{ ...buyNowProduct, quantity: buyNowQuantity }]
      : []
    : cartItems;



  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [saveAddress, setSaveAddress] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");

  const [address, setAddress] = useState({
    fullName: "",
    mobile: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    landmark: "",
  });

  // SHIPPING CHARGE
  const shippingCharge = 50;

  // SUBTOTAL
  const subtotal = checkoutItems.reduce(
    (total, item) =>
      total +
      Number(item.price) * Number(item.quantity || 1),
    0
  );

  // FINAL TOTAL
  const total =
    subtotal + (checkoutItems.length > 0 ? shippingCharge : 0);

  // HANDLE INPUT
  const handleChange = (e) => {
    const { name, value } = e.target;

    setAddress((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // PLACE ORDER
  const handlePlaceOrder = (e) => {

    e.preventDefault();

    if (checkoutItems.length === 0) {
      alert("Your order is empty!");
      return;
    }

    const newOrderId =
      "ART" + Date.now().toString().slice(-8);

    const order = {
      orderId: newOrderId,
      customer: address,
      products: checkoutItems,
      subtotal,
      shippingCharge,
      total,
      paymentMethod,
      orderDate: new Date().toLocaleDateString(),
      status: "Order Placed",
      orderType: isBuyNow ? "Buy Now" : "Cart Order",
    };

    // SAVE ORDER
    const previousOrders = JSON.parse(
      localStorage.getItem("artHubOrders") || "[]"
    );

    localStorage.setItem(
      "artHubOrders",
      JSON.stringify([...previousOrders, order])
    );

    // SAVE ADDRESS
    if (saveAddress) {
      localStorage.setItem(
        "artHubAddress",
        JSON.stringify(address)
      );
    }

    setOrderId(newOrderId);
    setOrderPlaced(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ORDER SUCCESS SCREEN
  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-[#faf7f2] flex items-center justify-center px-4 py-12">

        <div className="bg-white max-w-lg w-full rounded-3xl shadow-lg p-8 text-center border border-[#eee1d1]">

          <div className="w-20 h-20 bg-green-100 flex items-center justify-center rounded-full mx-auto mb-5">
            <CheckCircle size={45} className="text-green-600" />
          </div>

          <h1 className="text-3xl font-bold text-[#75472e] font-serif">
            Order Placed!
          </h1>

          <p className="text-gray-500 mt-3">
            Thank you for shopping with The Art Hub.
            Your order has been placed successfully.
          </p>

          <div className="bg-[#faf7f2] rounded-xl p-5 mt-7 text-left">

            <p className="text-gray-500 text-sm">
              Order ID
            </p>

            <h3 className="font-bold text-[#75472e] mt-1">
              {orderId}
            </h3>

            <div className="border-t border-[#e8d8c8] my-4" />

            <div className="flex justify-between">
              <span className="text-gray-500">
                Total Amount
              </span>

              <strong className="text-[#75472e]">
                ₹{total}
              </strong>
            </div>

            <div className="flex justify-between mt-3">
              <span className="text-gray-500">
                Payment
              </span>

              <strong>{paymentMethod}</strong>
            </div>

          </div>

          <button
            onClick={() => navigate("/Shop")}
            className="w-full mt-7 bg-[#75472e] text-white py-3 rounded-xl font-semibold hover:bg-[#4b2b1a] transition"
          >
            Continue Shopping
          </button>

        </div>

      </div>
    );
  }

  return (

    <div className="min-h-screen bg-[#faf7f2] py-10 px-4 md:px-8">

      <div className="max-w-7xl mx-auto">

        {/* PAGE HEADER */}

        <div className="mb-9">

          <h1 className="text-3xl md:text-4xl font-bold font-serif text-[#75472e]">
            Checkout
          </h1>

          <p className="text-gray-500 mt-2">
            Complete your order and bring handmade happiness home.
          </p>

          <div className="flex items-center gap-2 mt-5 text-sm flex-wrap">

            <span className="text-green-700 font-semibold">
              Cart
            </span>

            <ArrowRight size={15} className="text-gray-400" />

            <span className="text-[#75472e] font-bold">
              Checkout
            </span>

            <ArrowRight size={15} className="text-gray-400" />

            <span className="text-gray-400">
              Confirmation
            </span>

          </div>

        </div>

        {/* EMPTY CHECKOUT */}

        {checkoutItems.length === 0 ? (

          <div className="bg-white rounded-2xl shadow-sm p-12 text-center">

            <ShoppingBag
              size={55}
              className="mx-auto text-[#b68a69] mb-4"
            />

            <h2 className="text-2xl font-bold text-[#75472e]">
              Your Cart is Empty
            </h2>

            <p className="text-gray-500 mt-2">
              Add some beautiful handmade products first.
            </p>

            <button
              onClick={() => navigate("/Shop")}
              className="mt-6 bg-[#75472e] text-white px-7 py-3 rounded-xl hover:bg-[#4b2b1a] transition"
            >
              Explore Products
            </button>

          </div>

        ) : (

          <form onSubmit={handlePlaceOrder}>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">

              {/* LEFT SIDE */}

              <div className="lg:col-span-2 space-y-7">

                {/* DELIVERY ADDRESS */}

                <div className="bg-white rounded-2xl shadow-sm border border-[#eee1d1] p-5 md:p-7">

                  <div className="flex items-center gap-3 mb-6">

                    <div className="bg-[#f3e9dd] p-3 rounded-xl">
                      <MapPin className="text-[#75472e]" />
                    </div>

                    <div>
                      <h2 className="text-xl font-bold text-[#75472e]">
                        Delivery Address
                      </h2>

                      <p className="text-gray-500 text-sm">
                        Enter your delivery details
                      </p>
                    </div>

                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                    {/* FULL NAME */}

                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        Full Name *
                      </label>

                      <input
                        type="text"
                        name="fullName"
                        value={address.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                        className="w-full border border-[#e5d5c5] rounded-xl px-4 py-3 outline-none focus:border-[#75472e] focus:ring-2 focus:ring-[#75472e]/10"
                      />
                    </div>

                    {/* MOBILE */}

                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        Mobile Number *
                      </label>

                      <input
                        type="tel"
                        name="mobile"
                        value={address.mobile}
                        onChange={handleChange}
                        placeholder="Enter mobile number"
                        pattern="[6-9][0-9]{9}"
                        maxLength={10}
                        required
                        className="w-full border border-[#e5d5c5] rounded-xl px-4 py-3 outline-none focus:border-[#75472e] focus:ring-2 focus:ring-[#75472e]/10"
                      />
                    </div>

                    {/* EMAIL */}

                    <div className="sm:col-span-2">
                      <label className="block text-sm font-semibold mb-2">
                        Email Address *
                      </label>

                      <input
                        type="email"
                        name="email"
                        value={address.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                        className="w-full border border-[#e5d5c5] rounded-xl px-4 py-3 outline-none focus:border-[#75472e]"
                      />
                    </div>

                    {/* ADDRESS */}

                    <div className="sm:col-span-2">
                      <label className="block text-sm font-semibold mb-2">
                        Full Address *
                      </label>

                      <textarea
                        name="address"
                        value={address.address}
                        onChange={handleChange}
                        placeholder="House No, Building, Street, Area"
                        rows="3"
                        required
                        className="w-full border border-[#e5d5c5] rounded-xl px-4 py-3 outline-none focus:border-[#75472e] resize-none"
                      />
                    </div>

                    {/* CITY */}

                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        City *
                      </label>

                      <input
                        type="text"
                        name="city"
                        value={address.city}
                        onChange={handleChange}
                        placeholder="Enter city"
                        required
                        className="w-full border border-[#e5d5c5] rounded-xl px-4 py-3 outline-none focus:border-[#75472e]"
                      />
                    </div>

                    {/* STATE */}

                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        State *
                      </label>

                      <input
                        type="text"
                        name="state"
                        value={address.state}
                        onChange={handleChange}
                        placeholder="Enter state"
                        required
                        className="w-full border border-[#e5d5c5] rounded-xl px-4 py-3 outline-none focus:border-[#75472e]"
                      />
                    </div>

                    {/* PINCODE */}

                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        Pincode *
                      </label>

                      <input
                        type="text"
                        name="pincode"
                        value={address.pincode}
                        onChange={handleChange}
                        placeholder="6-digit pincode"
                        pattern="[0-9]{6}"
                        maxLength={6}
                        required
                        className="w-full border border-[#e5d5c5] rounded-xl px-4 py-3 outline-none focus:border-[#75472e]"
                      />
                    </div>

                    {/* LANDMARK */}

                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        Landmark (Optional)
                      </label>

                      <input
                        type="text"
                        name="landmark"
                        value={address.landmark}
                        onChange={handleChange}
                        placeholder="Nearby landmark"
                        className="w-full border border-[#e5d5c5] rounded-xl px-4 py-3 outline-none focus:border-[#75472e]"
                      />
                    </div>

                  </div>

                  {/* SAVE ADDRESS */}

                  <label className="flex items-center gap-2 mt-6 cursor-pointer">

                    <input
                      type="checkbox"
                      checked={saveAddress}
                      onChange={(e) => setSaveAddress(e.target.checked)}
                      className="accent-[#75472e] w-4 h-4"
                    />

                    <span className="text-sm text-gray-600">
                      Save this address for future orders
                    </span>

                  </label>

                </div>

                {/* PAYMENT METHOD */}

                <div className="bg-white rounded-2xl shadow-sm border border-[#eee1d1] p-5 md:p-7">

                  <div className="flex items-center gap-3 mb-6">

                    <div className="bg-[#f3e9dd] p-3 rounded-xl">
                      <CreditCard className="text-[#75472e]" />
                    </div>

                    <div>
                      <h2 className="text-xl font-bold text-[#75472e]">
                        Payment Method
                      </h2>

                      <p className="text-gray-500 text-sm">
                        Choose your preferred payment option
                      </p>
                    </div>

                  </div>

                  <div className="space-y-3">

                    {/* UPI */}

                    <label className={`flex items-center justify-between border rounded-xl p-4 cursor-pointer transition ${
                      paymentMethod === "UPI"
                        ? "border-[#75472e] bg-[#faf7f2]"
                        : "border-[#e5d5c5] hover:border-[#75472e]"
                    }`}>

                      <div className="flex items-center gap-3">

                        <input
                          type="radio"
                          name="payment"
                          value="UPI"
                          checked={paymentMethod === "UPI"}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="accent-[#75472e]"
                        />

                        <div>
                          <p className="font-semibold">
                            UPI Payment
                          </p>
                          <p className="text-xs text-gray-500">
                            Pay using UPI
                          </p>
                        </div>

                      </div>

                      <CreditCard className="text-[#75472e]" />

                    </label>

                    {/* COD */}

                    <label className={`flex items-center justify-between border rounded-xl p-4 cursor-pointer transition ${
                      paymentMethod === "COD"
                        ? "border-[#75472e] bg-[#faf7f2]"
                        : "border-[#e5d5c5] hover:border-[#75472e]"
                    }`}>

                      <div className="flex items-center gap-3">

                        <input
                          type="radio"
                          name="payment"
                          value="COD"
                          checked={paymentMethod === "COD"}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="accent-[#75472e]"
                        />

                        <div>
                          <p className="font-semibold">
                            Cash on Delivery
                          </p>
                          <p className="text-xs text-gray-500">
                            Pay when your order arrives
                          </p>
                        </div>

                      </div>

                      <Truck className="text-[#75472e]" />

                    </label>

                    {/* CARD */}

                    <label className={`flex items-center justify-between border rounded-xl p-4 cursor-pointer transition ${
                      paymentMethod === "CARD"
                        ? "border-[#75472e] bg-[#faf7f2]"
                        : "border-[#e5d5c5] hover:border-[#75472e]"
                    }`}>

                      <div className="flex items-center gap-3">

                        <input
                          type="radio"
                          name="payment"
                          value="CARD"
                          checked={paymentMethod === "CARD"}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="accent-[#75472e]"
                        />

                        <div>
                          <p className="font-semibold">
                            Credit / Debit Card
                          </p>
                          <p className="text-xs text-gray-500">
                            Pay using your card
                          </p>
                        </div>

                      </div>

                      <CreditCard className="text-[#75472e]" />

                    </label>

                  </div>

                  <p className="text-xs text-gray-500 mt-4">
                    Note: Online payment options are UI demonstrations.
                    Actual payment processing requires a payment gateway integration.
                  </p>

                </div>

                {/* ORDER ITEMS */}

                <div className="bg-white rounded-2xl shadow-sm border border-[#eee1d1] p-5 md:p-7">

                  <div className="flex items-center gap-3 mb-6">

                    <div className="bg-[#f3e9dd] p-3 rounded-xl">
                      <Package className="text-[#75472e]" />
                    </div>

                    <div>
                      <h2 className="text-xl font-bold text-[#75472e]">
                        Your Order Items
                      </h2>

                      <p className="text-sm text-gray-500">
                        {checkoutItems.length} different products
                      </p>
                    </div>

                  </div>

                  <div className="space-y-5">

                    {checkoutItems.map((item) => (

                      <div
                        key={item.id}
                        className="flex gap-4 items-center border-b border-[#eee1d1] pb-5 last:border-0 last:pb-0"
                      >

                        <img
                          src={item.image}
                          alt={item.title || item.name}
                          className="w-20 h-20 object-cover rounded-xl"
                        />

                        <div className="flex-1 min-w-0">

                          <h3 className="font-semibold text-[#75472e] line-clamp-2">
                            {item.title || item.name}
                          </h3>

                          <p className="text-sm text-gray-500 mt-1">
                            Quantity: {item.quantity || 1}
                          </p>

                          <p className="text-[#a65320] font-bold mt-1">
                            ₹{Number(item.price) * Number(item.quantity || 1)}
                          </p>

                        </div>

                      </div>

                    ))}

                  </div>

                </div>

              </div>

              {/* RIGHT SIDE - ORDER SUMMARY */}

              <div className="lg:col-span-1">

                <div className="bg-white rounded-2xl shadow-md border border-[#eee1d1] p-5 md:p-6 lg:sticky lg:top-6">

                  <h2 className="text-xl font-bold text-[#75472e] mb-6">
                    Order Summary
                  </h2>

                  {/* PRICE DETAILS */}

                  <div className="space-y-4">

                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">
                        Items Subtotal
                      </span>

                      <span className="font-semibold">
                        ₹{subtotal}
                      </span>
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">
                        Delivery Charges
                      </span>

                      <span className="font-semibold">
                        ₹{checkoutItems.length > 0 ? shippingCharge : 0}
                      </span>
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">
                        Discount
                      </span>

                      <span className="text-green-600 font-semibold">
                        ₹0
                      </span>
                    </div>

                    <div className="border-t border-dashed border-[#d9c4b1] pt-4">

                      <div className="flex justify-between items-center">

                        <span className="font-bold text-lg">
                          Order Total
                        </span>

                        <span className="text-2xl font-bold text-[#75472e]">
                          ₹{total}
                        </span>

                      </div>

                    </div>

                  </div>

                  {/* PLACE ORDER */}

                  <button
                    type="submit"
                    className="w-full mt-7 bg-[#75472e] text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#4b2b1a] transition duration-300 shadow-md"
                  >
                    <Lock size={17} />
                    Place Your Order
                  </button>

                  <p className="text-xs text-center text-gray-500 mt-3">
                    By placing your order, you agree to our terms and conditions.
                  </p>

                  {/* SECURITY */}

                  <div className="mt-6 bg-[#faf7f2] rounded-xl p-4 space-y-3">

                    <div className="flex items-center gap-2 text-sm text-[#75472e]">
                      <ShieldCheck size={19} />
                      <span className="font-semibold">
                        Safe & Secure Checkout
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Truck size={18} />
                      <span>Reliable Delivery</span>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Package size={18} />
                      <span>Carefully Packed Products</span>
                    </div>

                  </div>

                </div>

              </div>

            </div>

          </form>

        )}

      </div>

    </div>
  );
}
