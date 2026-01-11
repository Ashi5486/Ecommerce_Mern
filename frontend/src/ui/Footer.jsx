import React from "react";
import { Link } from "react-router-dom";
import {
  AiFillFacebook,
  AiFillInstagram,
  AiOutlineTwitter,
} from "react-icons/ai";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Info */}
        <div>
          <Link to="/">
            <img src="/logo.png" alt="Logo" className="w-32 mb-3" />
          </Link>
          <p className="text-sm text-gray-400">
            Your one-stop shop for the latest electronics, gadgets, and
            accessories at unbeatable prices.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-pink-400 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-pink-400 transition">
                Products
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-pink-400 transition">
                Cart
              </Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-pink-400 transition">
                Login
              </Link>
            </li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h3 className="text-white font-semibold mb-4">Customer Service</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-pink-400 cursor-pointer">Contact Us</li>
            <li className="hover:text-pink-400 cursor-pointer">
              Shipping Policy
            </li>
            <li className="hover:text-pink-400 cursor-pointer">
              Returns & Refunds
            </li>
            <li className="hover:text-pink-400 cursor-pointer">FAQs</li>
          </ul>
        </div>

        {/* Social & Newsletter */}
        <div>
          <h3 className="text-white font-semibold mb-4">Follow Us</h3>
          <div className="flex gap-4 text-2xl mb-4">
            <AiFillFacebook className="hover:text-pink-400 cursor-pointer" />
            <AiFillInstagram className="hover:text-pink-400 cursor-pointer" />
            <AiOutlineTwitter className="hover:text-pink-400 cursor-pointer" />
          </div>

          <p className="text-sm text-gray-400">
            Subscribe to get updates on new products and offers.
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} ElectroShop. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
