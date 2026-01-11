import React from "react";

const Button = ({
  children,
  type = "button",
  variant = "primary",
  className = "",
  onClick,
  disabled = false,
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-medium transition duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 rounded-md";

  const variants = {
    primary:
      "bg-pink-500 text-white hover:bg-pink-600 focus:ring-pink-400",
    secondary:
      "bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-400",
    outline:
      "border border-white text-white hover:bg-white hover:text-blue-600 focus:ring-white",
    gradient:
      "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-90 focus:ring-purple-400",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${
        disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
      } ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
