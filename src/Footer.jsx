
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaShoppingBag,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaTwitter,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";

const Footer = () => {
  const [email, setEmail] = useState("");

  function handleSubscribe(event) {
    event.preventDefault();

    if (!email.trim()) return;

    alert("Thank you for subscribing!");
    setEmail("");
  }

  return (
    <footer className="bg-gray-950 text-gray-300 mt-16">

      {/* Newsletter Section */}
      <div className="bg-orange-600">
        <div className="max-w-7xl mx-auto px-5 py-10 flex flex-col md:flex-row items-center justify-between gap-6">

          <div className="text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              Get 10% off your first order!
            </h2>
            <p className="text-orange-100 mt-2">
              Subscribe to our newsletter for special offers and updates.
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="flex w-full md:w-auto max-w-md"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email"
              className="min-w-0 flex-1 px-4 py-3 rounded-l-lg text-gray-900 outline-none"
            />

            <button
              type="submit"
              className="bg-gray-950 text-white px-5 py-3 rounded-r-lg hover:bg-gray-800 transition"
              aria-label="Subscribe"
            >
              <FaArrowRight />
            </button>
          </form>

        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-5 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div className="bg-orange-600 p-3 rounded-xl text-white">
                <FaShoppingBag size={25} />
              </div>

              <h2 className="text-2xl font-extrabold text-white">
                My<span className="text-orange-500">Cart</span>
              </h2>
            </Link>

            <p className="text-gray-400 leading-7 text-sm">
              Discover quality beauty and lifestyle products at great prices.
              Your happiness and satisfaction are our priority.
            </p>

            {/* Social Media */}
            <div className="flex items-center gap-3 mt-6">

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="bg-gray-800 p-3 rounded-full hover:bg-orange-600 hover:text-white transition"
              >
                <FaInstagram size={18} />
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="bg-gray-800 p-3 rounded-full hover:bg-orange-600 hover:text-white transition"
              >
                <FaFacebookF size={18} />
              </a>

              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="bg-gray-800 p-3 rounded-full hover:bg-orange-600 hover:text-white transition"
              >
                <FaYoutube size={18} />
              </a>

              <a
                href="https://x.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="bg-gray-800 p-3 rounded-full hover:bg-orange-600 hover:text-white transition"
              >
                <FaTwitter size={18} />
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-bold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-sm">
              <li>
                <Link to="/" className="hover:text-orange-500 transition">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/" className="hover:text-orange-500 transition">
                  Shop Products
                </Link>
              </li>

              <li>
                <Link to="/cart" className="hover:text-orange-500 transition">
                  Shopping Cart
                </Link>
              </li>

              <li>
                <Link to="/login" className="hover:text-orange-500 transition">
                  My Account
                </Link>
              </li>

              <li>
                <Link to="/signup" className="hover:text-orange-500 transition">
                  Create Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-white text-lg font-bold mb-6">
              Customer Service
            </h3>

            <ul className="space-y-4 text-sm">
              <li>
                <a href="#contact" className="hover:text-orange-500 transition">
                  Contact Us
                </a>
              </li>

              <li>
                <a href="#faq" className="hover:text-orange-500 transition">
                  FAQs
                </a>
              </li>

              <li>
                <a href="#shipping" className="hover:text-orange-500 transition">
                  Shipping Information
                </a>
              </li>

              <li>
                <a href="#returns" className="hover:text-orange-500 transition">
                  Returns & Refunds
                </a>
              </li>

              <li>
                <a href="#privacy" className="hover:text-orange-500 transition">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white text-lg font-bold mb-6">
              Contact Us
            </h3>

            <ul className="space-y-5 text-sm">

              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-orange-500 mt-1 shrink-0" />
                <span>India</span>
              </li>

              <li className="flex items-center gap-3">
                <FaEnvelope className="text-orange-500 shrink-0" />
                <a
                  href="mailto:support@glowcart.com"
                  className="hover:text-orange-500 transition break-all"
                >
                  support@Mycart.com
                </a>
              </li>

              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-orange-500 shrink-0" />
                <a
                  href="tel:+911234567890"
                  className="hover:text-orange-500 transition"
                >
                  +91 12345 67890
                </a>
              </li>

            </ul>
          </div>

        </div>

        {/* Payment Methods */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-5">

          <div className="text-center md:text-left">
            <h4 className="text-white font-semibold mb-3">
              We Accept
            </h4>

            <div className="flex flex-wrap justify-center md:justify-start gap-2">
              {["UPI", "VISA", "Mastercard", "RuPay", "Cash on Delivery"].map(
                (method) => (
                  <span
                    key={method}
                    className="bg-white text-gray-900 px-3 py-2 rounded text-xs font-bold"
                  >
                    {method}
                  </span>
                )
              )}
            </div>
          </div>

          <p className="text-gray-500 text-sm text-center">
            Secure shopping experience
          </p>

        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-5 py-6 flex flex-col md:flex-row justify-between items-center gap-3 text-sm text-gray-500">

          <p>
            © {new Date().getFullYear()} MyCart. All rights reserved.
          </p>

          <p>
            Made with ❤️ for a better shopping experience.
          </p>

        </div>
      </div>

    </footer>
  );
};

export default Footer;
