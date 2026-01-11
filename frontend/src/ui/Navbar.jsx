import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaUser } from 'react-icons/fa';
import axios from 'axios';

const Navbar = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check JWT token on mount
  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    setIsLoggedIn(!!token);
  }, []);

 const logoutHandler = async () => {
  try {
    const token = localStorage.getItem('accessToken');
    if (token) {
      await axios.post(
        'http://localhost:3000/api/v1/user/logout',
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
    }
  } catch (err) {
    console.error(err);
  } finally {
    localStorage.clear(); 
    setIsLoggedIn(false); 
    navigate('/login', { replace: true }); // 🔥 prevent back navigation
  }
};
  return (
    <nav className="fixed top-0 left-0 w-full bg-white border-b z-50 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        
        {/* Logo */}
        <Link to="/" className="text-xl font-bold text-blue-600">
          ShopEase
        </Link>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 mx-6">
          <input
            type="text"
            placeholder="Search for products, brands and more"
            className="w-full border border-gray-300 rounded-l-md px-4 py-2 focus:outline-none"
          />
          <button className="bg-blue-600 text-white px-5 rounded-r-md hover:bg-blue-700">
            Search
          </button>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-6">
          {/* Cart */}
          <Link to="/cart" className="relative text-gray-700 hover:text-blue-600">
            <FaShoppingCart size={20} />
          </Link>

          {/* Auth Links */}
          {!isLoggedIn ? (
            <>
              <Link to="/login" className="flex items-center gap-2 text-sm hover:text-blue-600">
                <FaUser />
                Login
              </Link>
              <Link
                to="/signup"
                className="text-sm bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <>
              <Link to="/profile" className="flex items-center gap-2 text-sm hover:text-blue-600">
                <FaUser />
                Profile
              </Link>
              <button
                onClick={logoutHandler} 
                className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
