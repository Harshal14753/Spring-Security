import React from "react";

const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-lg">
        <h1 className="text-3xl font-bold text-red-600 mb-6">
          Admin Dashboard
        </h1>

        <p className="mb-3">
          <strong>Welcome:</strong> Administrator
        </p>

        <p className="mb-6">
          <strong>Role:</strong>
          <span className="ml-2 bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
            ADMIN
          </span>
        </p>

        <div className="bg-blue-100 rounded-lg p-4 mb-6">
          <h2 className="font-semibold">Total Users</h2>
          <p className="text-3xl font-bold text-blue-700">25</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
            Manage Users
          </button>

          <button className="bg-gray-700 text-white py-2 rounded hover:bg-gray-800">
            Settings
          </button>
        </div>

        <button className="mt-8 w-full bg-red-600 text-white py-2 rounded hover:bg-red-700">
          Logout
        </button>
      </div>
    </div>
  );
};

export default AdminDashboard;