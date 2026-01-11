import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  increaseQty,
  decreaseQty,
  removeFromCart,
} from "../redux/productSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const { cart } = useSelector((store) => store.product);

  if (!cart.items.length) {
    return (
      <div className="pt-24 text-center">
        <h2 className="text-xl font-semibold">Your cart is empty 🛒</h2>
      </div>
    );
  }

  return (
    <div className="pt-24 max-w-4xl mx-auto px-4">
      <h1 className="text-2xl font-bold mb-6">My Cart</h1>

      {cart.items.map((item) => (
        <div
          key={item.id}
          className="flex justify-between items-center bg-white p-4 mb-4 rounded shadow"
        >
          <div>
            <h2 className="font-semibold">{item.title}</h2>
            <p className="text-gray-500">₹{item.price}</p>
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => dispatch(decreaseQty(item.id))}
              className="px-3 py-1 border rounded"
            >
              −
            </button>

            <span className="font-semibold">{item.quantity}</span>

            <button
              onClick={() => dispatch(increaseQty(item.id))}
              className="px-3 py-1 border rounded"
            >
              +
            </button>
          </div>

          {/* Remove */}
          <button
            onClick={() => dispatch(removeFromCart(item.id))}
            className="text-red-500 font-medium"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
};

export default Cart;
