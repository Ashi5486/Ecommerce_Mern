import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { useSelector } from "react-redux"; // ✅ ADD
import Button from "../ui/button";
import axios from "axios";

function Navbar() {
  const navigate = useNavigate();
  const accessToken = localStorage.getItem("accessToken");
  const user = !!accessToken;

  // ✅ GET CART FROM REDUX
  const { cart } = useSelector((store) => store.product);
  const cartCount = cart.items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const logoutHandler = async () => {
    try {
      const res = await axios.post(
        "http://localhost:3000/api/v1/user/logout",
        {},
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      if (res.data.success) {
        localStorage.removeItem("accessToken");
        navigate("/login");
      }
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <header className="bg-pink-50 fixed top-0 w-full z-20 border-b border-pink-200 h-16">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 h-full">

        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img src="/logo.png" alt="Logo" className="w-20 object-contain" />
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-6">

          <ul className="flex items-center gap-6 text-gray-700 font-medium">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            {user && <li><Link to="/profile">Profile</Link></li>}
          </ul>

          {/* ✅ CART COUNT */}
          <Link to="/cart" className="relative">
            <AiOutlineShoppingCart className="text-2xl text-gray-700 hover:text-pink-600 transition" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Auth Button */}
          {user ? (
            <Button
              onClick={logoutHandler}
              className="bg-pink-500 text-white px-4 py-1.5 rounded-md hover:bg-pink-600 transition"
            >
              Logout
            </Button>
          ) : (
            <Link to="/login">
              <Button className="bg-linear-to-r from-purple-600 to-blue-600 text-white px-4 py-1.5 rounded-md hover:opacity-90 transition">
                Login
              </Button>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
