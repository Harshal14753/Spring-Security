import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import http from "../config/AxiosHelper";
import { logout, profile } from "../service/AuthService";

export default function UserDashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    role: "",
  });

  const [loading, setLoading] = useState(true);

  // Load User Profile
  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const token = localStorage.getItem("accessToken");

      const response = await profile();
      console.log("Profile Response:", response);
      setUser(response);
    } catch (error) {
      console.log(error);
      alert("Failed to load profile.");
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const handleLogout = async () => {
    try {
      const response = await logout();
      console.log("Logout Response:", response);
      navigate("/login");
    } catch (error) {
      console.error("Error during logout:", error);
      alert("Logout failed.");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl font-semibold">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {/* Header */}
      <div className="bg-blue-600 text-white rounded-lg p-6 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">
            Welcome, {user.name}
          </h1>
          <p className="text-sm mt-1">
            User Dashboard
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      {/* Profile Card */}
      <div className="bg-white shadow-md rounded-lg p-6 mt-8">
        <h2 className="text-2xl font-semibold mb-4">
          Profile Information
        </h2>

        <div className="space-y-3">
          <p>
            <span className="font-semibold">Name:</span> {user.name}
          </p>

          <p>
            <span className="font-semibold">Email:</span> {user.email}
          </p>

          <p>
            <span className="font-semibold">Role:</span> {user.role}
          </p>
        </div>
      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-bold">My Profile</h3>
          <p className="text-gray-600 mt-2">
            View and update your profile.
          </p>

          <button
            className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
            onClick={() => navigate("/profile")}
          >
            View
          </button>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-bold">Settings</h3>
          <p className="text-gray-600 mt-2">
            Manage your account settings.
          </p>

          <button
            className="mt-4 bg-green-500 text-white px-4 py-2 rounded"
            onClick={() => navigate("/settings")}
          >
            Open
          </button>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-bold">Help</h3>
          <p className="text-gray-600 mt-2">
            Contact support if needed.
          </p>

          <button
            className="mt-4 bg-purple-500 text-white px-4 py-2 rounded"
            onClick={() => navigate("/help")}
          >
            Help
          </button>
        </div>
      </div>
    </div>
  );
}