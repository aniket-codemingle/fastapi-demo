import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";

export default function Users() {
  const { logout } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get("/users");
        setUsers(res.data);
      } catch (err) {
        if (err.response?.status === 401) logout(); // token invalid
      }
    };
    fetchUsers();
  }, [logout]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await api.delete(`/users/${id}`);
      setUsers(users.filter((u) => u.id !== id));
    } catch (err) {
      console.error("Failed to delete user", err);
      alert("Failed to delete user");
    }
  };

  const handleView = (id) => {
    // Navigate to UserDetail page
    navigate(`/users/${id}`);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* Header + Buttons */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Users List</h2>

        <div className="flex gap-2">
          {/* Create User button */}
          <button
            onClick={() => navigate("/users/create")}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
          >
            Create User
          </button>

        </div>
      </div>

      {/* Users table */}
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <ul>
          {users.map((u) => (
            <li
              key={u.id}
              className="flex justify-between items-center px-4 py-3 border-b last:border-b-0"
            >
              <div>
                <p className="font-medium">{u.full_name}</p>
                <p className="text-sm text-gray-500">{u.email}</p>
                <p className="text-sm text-gray-500">{u.phone}</p>
              </div>

              {/* Buttons */}
              <button
                onClick={() => handleView(u.id)}
                className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
              >
                View
              </button>

              <button
                onClick={() => navigate(`/users/edit/${u.id}`)}
                className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(u.id)}
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
              >
                Delete
              </button>

            </li>
          ))}
        </ul>
        {users.length === 0 && (
          <p className="text-center text-gray-400 py-4">No users found</p>
        )}
      </div>
    </div>
  );
}
