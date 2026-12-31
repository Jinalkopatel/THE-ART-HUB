
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount } = useCart();

  return (
    <nav className="sticky top-0 z-50 shadow-md bg-amber-900 text-white rounded-b-lg">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        <Link to="/" className="flex items-center gap-2">
          <img
            src="/images/art1.png"
            alt="Art Hub Logo"
            className="w-14 h-14 object-contain"
          />
          <div>
            <h1 className="text-xl md:text-2xl font-bold">Art Hub</h1>
            <p className="text-xs">Create • Decorate • Gift</p>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-6 font-semibold">
          <Link to="/">Home</Link>
          <Link to="/Shop">Shop</Link>
          <Link to="/About">About Us</Link>
          <Link to="/Contact">Contact</Link>
          <Link to="/CustomOrders">Custom Orders</Link>
        </div>

        <div className="hidden lg:flex items-center gap-5 text-xl">
          <Link to="/wishlist" title="Wishlist">♡</Link>

          <Link to="/cart" title="Cart" className="relative">
            🛒
            {cartCount > 0 && (
              <span className="absolute -top-3 -right-3 bg-orange-600 text-white text-xs rounded-full min-w-5 h-5 flex items-center justify-center px-1">
                {cartCount}
              </span>
            )}
          </Link>

          <Link to="/profile" title="Profile">👤</Link>

          <Link
            to="/Login"
            className="rounded-2xl border border-orange-700 py-1.5 px-3 text-sm"
          >
            Login
          </Link>

          <Link
            to="/Register"
            className="rounded-2xl bg-orange-700 px-3 py-1.5 text-white text-sm"
          >
            Register
          </Link>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-3xl"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden border-t px-5 py-4 flex flex-col gap-4 font-semibold">
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/Shop" onClick={() => setMenuOpen(false)}>Shop</Link>
          <Link to="/About" onClick={() => setMenuOpen(false)}>About Us</Link>
          <Link to="/Contact" onClick={() => setMenuOpen(false)}>Contact</Link>
          <Link to="/CustomOrders" onClick={() => setMenuOpen(false)}>Custom Orders</Link>

          <hr />

          <Link to="/wishlist" onClick={() => setMenuOpen(false)}>
            ♡ Wishlist
          </Link>

          <Link to="/cart" onClick={() => setMenuOpen(false)}>
            🛒 Cart ({cartCount})
          </Link>

          <Link to="/profile" onClick={() => setMenuOpen(false)}>
            👤 Profile
          </Link>

          <div className="flex gap-3">
            <Link
              to="/Login"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl border border-orange-700 py-2 px-4 text-sm"
            >
              Login
            </Link>

            <Link
              to="/Register"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl bg-orange-700 text-white py-2 px-4 text-sm"
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
