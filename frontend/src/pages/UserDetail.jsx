// src/pages/UserDetail.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function UserDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get(`/users/${id}`);
        setUser(res.data);
      } catch (err) {
        setError(err.response?.data || "Failed to load user");
      }
    };
    fetch();
  }, [id]);

  const handleDelete = async () => {
    if (!confirm("Delete this user?")) return;
    try {
      await api.delete(`/users/${id}`);
      nav("/users");
    } catch (err) {
      setError(err.response?.data || "Delete failed");
    }
  };

  if (error)
    return (
      <div className="p-6 text-red-600 font-medium">
        {JSON.stringify(error)}
      </div>
    );
  if (!user)
    return (
      <div className="p-6 text-gray-500 font-medium">
        Loading...
      </div>
    );

  return (
    <div className="p-6 max-w-2xl mx-auto bg-white shadow-md rounded-lg">
      <h2 className="text-2xl font-bold mb-4">{user.full_name}</h2>
      <p className="mb-2">
        <span className="font-semibold">Email:</span> {user.email}
      </p>
      <p className="mb-4">
        <span className="font-semibold">Phone:</span> {user.phone || "—"}
      </p>

      <div className="flex gap-2">
        <button
          onClick={() => nav(-1)}
          className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
        >
          Back
        </button>
        <button
          onClick={handleDelete}
          className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
