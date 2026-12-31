
import { Routes, Route, useLocation } from "react-router-dom";

import Home from "./Pages/Home";
import Shop from "./Pages/Shop";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Cart from "./Pages/Cart";
import Wishlist from "./Pages/Wishlist";
import CustomOrder from "./Pages/CustomOrders";
import Navbar from "./components/Navbar";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Footer from "./components/Footer";
import CategoryProducts from "./Pages/CategoryProducts";
import Profile from "./Pages/Profile";
import { CartProvider } from "./context/CartContext";
import ProductDetails from "./Pages/productDetails";
import ForgotPassword from "./Pages/ForgotPassword";
import AdminDashboard from "./admin/AdminDashboard";
import Products from "./admin/Products";
import Checkout from "./Pages/checkout";
import AdminSettings from "./admin/AdminSettings";


function AppContent() {
  const location = useLocation();

 
const hideLayout =
  location.pathname.toLowerCase().startsWith("/admin") ||
  [
    "/wishlist",
    "/login",
    "/register",
    "/cart",
    "/profile",
    "/forgotpassword",
    "/checkout"
  ].includes(location.pathname.toLowerCase()) ||
  location.pathname.toLowerCase().startsWith("/product/");

  return (
    <div>
      {!hideLayout && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Shop" element={<Shop />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Cart" element={<Cart />} />
        <Route path="/Wishlist" element={<Wishlist />} />
        <Route path="/CustomOrders" element={<CustomOrder />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/Profile" element={<Profile/>} />
        <Route path="/products" element={<CategoryProducts />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/ForgotPassword" element={<ForgotPassword />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/products" element={<Products />} />
        <Route path="/admin/profile" element={<Profile />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/admin/settings" element={<AdminSettings />}/>        



      </Routes>

      {!hideLayout && <Footer />}
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;
