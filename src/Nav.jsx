
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  HiOutlineShoppingBag,
  HiOutlineUser,
  HiOutlineSearch,
  HiMenuAlt3,
  HiX,
} from "react-icons/hi";
import { withCart } from "./withProvider";

const Nav = ({ cartCount = 0 }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleSearch() {
    closeMenu();
    document.getElementById("product-search")?.focus();
    document.getElementById("product-search")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">

      {/* Top Offer */}
      <div className="bg-orange-600 text-white text-center py-2 text-xs sm:text-sm">
        Free Shipping on Orders Above $50!
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex justify-between items-center py-4">

          {/* Logo */}
          <Link to="/" onClick={closeMenu} className="flex items-center gap-2">
            <div className="bg-orange-600 text-white p-3 rounded-xl">
              <HiOutlineShoppingBag size={27} />
            </div>

            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900">
                My<span className="text-orange-600">Cart</span>
              </h1>
              <p className="text-xs text-gray-500">
                Beauty & Lifestyle Store
              </p>
            </div>
          </Link>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-6">

            <button
              type="button"
              onClick={handleSearch}
              aria-label="Search products"
              className="text-gray-700 hover:text-orange-600"
            >
              <HiOutlineSearch size={23} />
            </button>

            <Link
              to="/login"
              className="flex items-center gap-2 text-gray-700 hover:text-orange-600 font-medium"
            >
              <HiOutlineUser size={21} />
              Login
            </Link>

            <Link
              to="/signup"
              className="bg-orange-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-orange-700 transition"
            >
              Sign Up
            </Link>

            <Link
              to="/cart"
              className="relative text-gray-700 hover:text-orange-600"
              aria-label={`Shopping cart with ${cartCount} items`}
            >
              <HiOutlineShoppingBag size={27} />

              <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            </Link>

          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-4">

            <button
              type="button"
              onClick={handleSearch}
              aria-label="Search products"
              className="text-gray-700"
            >
              <HiOutlineSearch size={23} />
            </button>

            <Link to="/cart" onClick={closeMenu} className="relative">
              <HiOutlineShoppingBag size={26} />

              <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              className="text-2xl text-gray-800"
            >
              {menuOpen ? <HiX /> : <HiMenuAlt3 />}
            </button>

          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-200 py-5 flex flex-col gap-4">

            <Link
              to="/login"
              onClick={closeMenu}
              className="flex items-center gap-3 text-gray-700 hover:text-orange-600"
            >
              <HiOutlineUser size={21} />
              Login
            </Link>

            <Link
              to="/signup"
              onClick={closeMenu}
              className="bg-orange-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-orange-700"
            >
              Sign Up / Create Account
            </Link>

            <Link
              to="/cart"
              onClick={closeMenu}
              className="flex items-center justify-between text-gray-700"
            >
              <span className="flex items-center gap-3">
                <HiOutlineShoppingBag size={21} />
                Shopping Cart
              </span>

              <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-bold">
                {cartCount} Items
              </span>
            </Link>

          </div>
        )}

      </div>
    </header>
  );
};

export default withCart(Nav);
