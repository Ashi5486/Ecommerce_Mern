import React, { useState } from 'react';
import axios from 'axios';
import { AiFillEye, AiFillEyeInvisible } from 'react-icons/ai';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleBlur = (field) => {
    setTouched({ ...touched, [field]: true });
  };

  // Validation
  const errors = {};
  if (!formData.email.trim()) errors.email = 'Email is required';
  else if (!/\S+@\S+\.\S+/.test(formData.email))
    errors.email = 'Invalid email address';
  if (!formData.password) errors.password = 'Password is required';

  const allValid = Object.keys(errors).length === 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!allValid) {
      toast.error('Please fix the errors before submitting!');
      return;
    }

    try {
      const response = await axios.post(
        'http://localhost:5000/api/v1/user/login',
        {
          email: formData.email,
          password: formData.password,
        }
      );

      if (response.status === 200) {
        // ✅ Save JWT to localStorage
        localStorage.setItem('accessToken', response.data.token);

        // ✅ Toast success
        toast.success('Login successful! Redirecting...');

        // ✅ Redirect after short delay
        setTimeout(() => {
          navigate('/products');
        }, 1500);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    }
  };

  const inputClass = (field) =>
    touched[field]
      ? errors[field]
        ? 'border-red-500 focus:ring-red-400'
        : 'border-green-500 focus:ring-green-400'
      : 'border-gray-300 focus:ring-indigo-400';

  return (
    <div className="flex justify-center items-center min-h-screen bg-linear-to-br from-blue-100 to-indigo-200 px-4">
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="bg-white p-6 rounded-xl shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-1 text-center text-indigo-700">
          Welcome Back
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Login to access your electronics store
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-gray-700 mb-1">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={() => handleBlur('email')}
              className={`w-full px-4 py-2 border rounded-md focus:ring-2 ${inputClass(
                'email'
              )}`}
            />
            {touched.email && errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-700 mb-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                onBlur={() => handleBlur('password')}
                className={`w-full px-4 py-2 border rounded-md focus:ring-2 ${inputClass(
                  'password'
                )}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xl text-gray-500"
              >
                {showPassword ? <AiFillEye /> : <AiFillEyeInvisible />}
              </button>
            </div>
            {touched.password && errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          {/* Forgot password */}
          <div className="text-right">
            <a
              href="/forgot-password"
              className="text-sm text-indigo-600 hover:underline"
            >
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition"
          >
            Login
          </button>
        </form>

        <p className="text-center text-gray-600 mt-4">
          New here?{' '}
          <a
            href="/signup"
            className="text-indigo-600 font-semibold hover:underline"
          >
            Create an account
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
