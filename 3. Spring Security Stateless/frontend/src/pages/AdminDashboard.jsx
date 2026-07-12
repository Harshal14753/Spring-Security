import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { profile } from "../service/AuthService";


export default function AdminDashboard() {
  const navigate = useNavigate();

  const [admin, setAdmin] = useState({
    name: "",
    email: "",
    role: "",
  });

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalAdmins: 0,
    totalActiveUsers: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  // Fetch Admin Profile and Dashboard Stats
  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("accessToken");

      const profileResponse = await profile();

      setAdmin(profileResponse.data);
      // setStats(statsResponse.data);
    } catch (error) {
      console.error(error);
      alert("Failed to load dashboard.");
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl font-bold">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* Header */}
      <div className="bg-indigo-600 text-white p-6 rounded-lg flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">
            Admin Dashboard
          </h1>
          <p className="mt-1">
            Welcome, {admin.name}
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      {/* Admin Details */}
      <div className="bg-white rounded-lg shadow p-6 mt-8">
        <h2 className="text-2xl font-semibold mb-4">
          Admin Information
        </h2>

        <p>
          <strong>Name:</strong> {admin.name}
        </p>

        <p className="mt-2">
          <strong>Email:</strong> {admin.email}
        </p>

        <p className="mt-2">
          <strong>Role:</strong> {admin.role}
        </p>
      </div>

      {/* Dashboard Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">

        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h2 className="text-4xl font-bold text-blue-600">
            {stats.totalUsers}
          </h2>
          <p className="mt-2 text-gray-600">
            Total Users
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h2 className="text-4xl font-bold text-green-600">
            {stats.totalAdmins}
          </h2>
          <p className="mt-2 text-gray-600">
            Total Admins
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h2 className="text-4xl font-bold text-purple-600">
            {stats.totalActiveUsers}
          </h2>
          <p className="mt-2 text-gray-600">
            Active Users
          </p>
        </div>

      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">

        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-xl font-semibold">
            Manage Users
          </h3>

          <p className="text-gray-500 mt-2">
            View, edit and delete users.
          </p>

          <button
            onClick={() => navigate("/admin/users")}
            className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
          >
            Open
          </button>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-xl font-semibold">
            Manage Roles
          </h3>

          <p className="text-gray-500 mt-2">
            Update user roles.
          </p>

          <button
            onClick={() => navigate("/admin/roles")}
            className="mt-4 bg-green-500 text-white px-4 py-2 rounded"
          >
            Open
          </button>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-xl font-semibold">
            Settings
          </h3>

          <p className="text-gray-500 mt-2">
            Manage application settings.
          </p>

          <button
            onClick={() => navigate("/admin/settings")}
            className="mt-4 bg-purple-500 text-white px-4 py-2 rounded"
          >
            Open
          </button>
        </div>

      </div>

    </div>
  );
}