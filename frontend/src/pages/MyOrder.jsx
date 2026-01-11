// pages/MyOrders.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem("accessToken");

      const res = await axios.get(
        "http://localhost:3000/api/v1/orders/my-orders",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setOrders(res.data);
    };

    fetchOrders();
  }, []);

  return (
    <div className="mt-24 max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold mb-6">My Orders</h2>

      {orders.map((order) => (
        <div key={order._id} className="border p-4 mb-4 rounded">
          <p className="font-medium">Order ID: {order._id}</p>
          <p>Status: {order.status}</p>
          <p>Total: ₹{order.totalAmount}</p>
        </div>
      ))}
    </div>
  );
};

export default MyOrders;
