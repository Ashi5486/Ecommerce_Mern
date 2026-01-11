// pages/Profile.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("accessToken");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const res = await axios.get(
          "http://localhost:3000/api/v1/user/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setUser(res.data.user);
        setName(res.data.user.name);
      } catch (error) {
        console.error(error);
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const updateProfileHandler = async () => {
    try {
      const token = localStorage.getItem("accessToken");

      const res = await axios.put(
        "http://localhost:3000/api/v1/user/profile",
        { name },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUser(res.data.user);
      alert("Profile updated successfully");
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) return <p className="mt-24 text-center">Loading...</p>;

  return (
    <div className="mt-24 max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">My Profile</h2>

      <div className="mb-4">
        <label className="block text-sm text-gray-600">Email</label>
        <input
          value={user.email}
          disabled
          className="w-full border px-3 py-2 rounded bg-gray-100"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm text-gray-600">Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border px-3 py-2 rounded"
        />
      </div>

      <button
        onClick={updateProfileHandler}
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        Update Profile
      </button>
    </div>
  );
};

export default Profile;
