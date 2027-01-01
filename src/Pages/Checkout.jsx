
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useFormik } from "formik";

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
import { checkoutValidationSchema } from "../validation/validationSchemas";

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



  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [placedPaymentMethod, setPlacedPaymentMethod] = useState("COD");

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

  // FORMIK SETUP
  const formik = useFormik({
    initialValues: {
      fullName: "",
      mobile: "",
      email: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
      landmark: "",
      saveAddress: false,
      paymentMethod: "COD",
    },
    validationSchema: checkoutValidationSchema,
    onSubmit: (values, { setSubmitting }) => {
      if (checkoutItems.length === 0) {
        alert("Your order is empty!");
        setSubmitting(false);
        return;
      }

      const customerAddress = {
        fullName: values.fullName.trim(),
        mobile: values.mobile.trim(),
        email: values.email.trim(),
        address: values.address.trim(),
        city: values.city.trim(),
        state: values.state.trim(),
        pincode: values.pincode.trim(),
        landmark: values.landmark.trim(),
      };

      const newOrderId =
        "ART" + Date.now().toString().slice(-8);

      const order = {
        orderId: newOrderId,
        customer: customerAddress,
        products: checkoutItems,
        subtotal,
        shippingCharge,
        total,
        paymentMethod: values.paymentMethod,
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
      if (values.saveAddress) {
        localStorage.setItem(
          "artHubAddress",
          JSON.stringify(customerAddress)
        );
      }

      setOrderId(newOrderId);
      setPlacedPaymentMethod(values.paymentMethod);
      setOrderPlaced(true);
      setSubmitting(false);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    },
  });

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

              <strong>{placedPaymentMethod}</strong>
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

          <form onSubmit={formik.handleSubmit} noValidate>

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
                        value={formik.values.fullName}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        placeholder="Enter your full name"
                        className={`w-full border rounded-xl px-4 py-3 outline-none focus:border-[#75472e] focus:ring-2 focus:ring-[#75472e]/10 ${
                          formik.touched.fullName && formik.errors.fullName
                            ? "border-red-500"
                            : "border-[#e5d5c5]"
                        }`}
                      />

                      {formik.touched.fullName && formik.errors.fullName && (
                        <p className="text-red-500 text-xs mt-1.5" role="alert">
                          {formik.errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* MOBILE */}

                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        Mobile Number *
                      </label>

                      <input
                        type="tel"
                        name="mobile"
                        value={formik.values.mobile}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        placeholder="Enter mobile number"
                        maxLength={10}
                        className={`w-full border rounded-xl px-4 py-3 outline-none focus:border-[#75472e] focus:ring-2 focus:ring-[#75472e]/10 ${
                          formik.touched.mobile && formik.errors.mobile
                            ? "border-red-500"
                            : "border-[#e5d5c5]"
                        }`}
                      />

                      {formik.touched.mobile && formik.errors.mobile && (
                        <p className="text-red-500 text-xs mt-1.5" role="alert">
                          {formik.errors.mobile}
                        </p>
                      )}
                    </div>

                    {/* EMAIL */}

                    <div className="sm:col-span-2">
                      <label className="block text-sm font-semibold mb-2">
                        Email Address *
                      </label>

                      <input
                        type="email"
                        name="email"
                        value={formik.values.email}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        placeholder="Enter your email"
                        className={`w-full border rounded-xl px-4 py-3 outline-none focus:border-[#75472e] ${
                          formik.touched.email && formik.errors.email
                            ? "border-red-500"
                            : "border-[#e5d5c5]"
                        }`}
                      />

                      {formik.touched.email && formik.errors.email && (
                        <p className="text-red-500 text-xs mt-1.5" role="alert">
                          {formik.errors.email}
                        </p>
                      )}
                    </div>

                    {/* ADDRESS */}

                    <div className="sm:col-span-2">
                      <label className="block text-sm font-semibold mb-2">
                        Full Address *
                      </label>

                      <textarea
                        name="address"
                        value={formik.values.address}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        placeholder="House No, Building, Street, Area"
                        rows="3"
                        className={`w-full border rounded-xl px-4 py-3 outline-none focus:border-[#75472e] resize-none ${
                          formik.touched.address && formik.errors.address
                            ? "border-red-500"
                            : "border-[#e5d5c5]"
                        }`}
                      />

                      {formik.touched.address && formik.errors.address && (
                        <p className="text-red-500 text-xs mt-1.5" role="alert">
                          {formik.errors.address}
                        </p>
                      )}
                    </div>

                    {/* CITY */}

                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        City *
                      </label>

                      <input
                        type="text"
                        name="city"
                        value={formik.values.city}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        placeholder="Enter city"
                        className={`w-full border rounded-xl px-4 py-3 outline-none focus:border-[#75472e] ${
                          formik.touched.city && formik.errors.city
                            ? "border-red-500"
                            : "border-[#e5d5c5]"
                        }`}
                      />

                      {formik.touched.city && formik.errors.city && (
                        <p className="text-red-500 text-xs mt-1.5" role="alert">
                          {formik.errors.city}
                        </p>
                      )}
                    </div>

                    {/* STATE */}

                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        State *
                      </label>

                      <input
                        type="text"
                        name="state"
                        value={formik.values.state}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        placeholder="Enter state"
                        className={`w-full border rounded-xl px-4 py-3 outline-none focus:border-[#75472e] ${
                          formik.touched.state && formik.errors.state
                            ? "border-red-500"
                            : "border-[#e5d5c5]"
                        }`}
                      />

                      {formik.touched.state && formik.errors.state && (
                        <p className="text-red-500 text-xs mt-1.5" role="alert">
                          {formik.errors.state}
                        </p>
                      )}
                    </div>

                    {/* PINCODE */}

                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        Pincode *
                      </label>

                      <input
                        type="text"
                        name="pincode"
                        value={formik.values.pincode}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        placeholder="6-digit pincode"
                        maxLength={6}
                        className={`w-full border rounded-xl px-4 py-3 outline-none focus:border-[#75472e] ${
                          formik.touched.pincode && formik.errors.pincode
                            ? "border-red-500"
                            : "border-[#e5d5c5]"
                        }`}
                      />

                      {formik.touched.pincode && formik.errors.pincode && (
                        <p className="text-red-500 text-xs mt-1.5" role="alert">
                          {formik.errors.pincode}
                        </p>
                      )}
                    </div>

                    {/* LANDMARK */}

                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        Landmark (Optional)
                      </label>

                      <input
                        type="text"
                        name="landmark"
                        value={formik.values.landmark}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        placeholder="Nearby landmark"
                        className={`w-full border rounded-xl px-4 py-3 outline-none focus:border-[#75472e] ${
                          formik.touched.landmark && formik.errors.landmark
                            ? "border-red-500"
                            : "border-[#e5d5c5]"
                        }`}
                      />

                      {formik.touched.landmark && formik.errors.landmark && (
                        <p className="text-red-500 text-xs mt-1.5" role="alert">
                          {formik.errors.landmark}
                        </p>
                      )}
                    </div>

                  </div>

                  {/* SAVE ADDRESS */}

                  <label className="flex items-center gap-2 mt-6 cursor-pointer">

                    <input
                      type="checkbox"
                      name="saveAddress"
                      checked={formik.values.saveAddress}
                      onChange={formik.handleChange}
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
                      formik.values.paymentMethod === "UPI"
                        ? "border-[#75472e] bg-[#faf7f2]"
                        : "border-[#e5d5c5] hover:border-[#75472e]"
                    }`}>

                      <div className="flex items-center gap-3">

                        <input
                          type="radio"
                          name="paymentMethod"
                          value="UPI"
                          checked={formik.values.paymentMethod === "UPI"}
                          onChange={formik.handleChange}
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
                      formik.values.paymentMethod === "COD"
                        ? "border-[#75472e] bg-[#faf7f2]"
                        : "border-[#e5d5c5] hover:border-[#75472e]"
                    }`}>

                      <div className="flex items-center gap-3">

                        <input
                          type="radio"
                          name="paymentMethod"
                          value="COD"
                          checked={formik.values.paymentMethod === "COD"}
                          onChange={formik.handleChange}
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
                      formik.values.paymentMethod === "CARD"
                        ? "border-[#75472e] bg-[#faf7f2]"
                        : "border-[#e5d5c5] hover:border-[#75472e]"
                    }`}>

                      <div className="flex items-center gap-3">

                        <input
                          type="radio"
                          name="paymentMethod"
                          value="CARD"
                          checked={formik.values.paymentMethod === "CARD"}
                          onChange={formik.handleChange}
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

                  {formik.touched.paymentMethod && formik.errors.paymentMethod && (
                    <p className="text-red-500 text-xs mt-2" role="alert">
                      {formik.errors.paymentMethod}
                    </p>
                  )}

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
                    disabled={formik.isSubmitting}
                    className="w-full mt-7 bg-[#75472e] text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#4b2b1a] transition duration-300 shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    <Lock size={17} />
                    {formik.isSubmitting ? "Placing Order..." : "Place Your Order"}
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
