import React from "react";

const UserDashboard = () => {
  const user = {
    name: "Harshal",
    email: "harshal@gmail.com",
    role: "USER",
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-lg">
        <h1 className="text-3xl font-bold text-blue-600 mb-6">
          User Dashboard
        </h1>

        <div className="space-y-3">
          <p>
            <strong>Name:</strong> {user.name}
          </p>

          <p>
            <strong>Email:</strong> {user.email}
          </p>

          <p>
            <strong>Role:</strong>
            <span className="ml-2 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
              {user.role}
            </span>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-8">
          <button className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
            My Profile
          </button>

          <button className="bg-purple-600 text-white py-2 rounded hover:bg-purple-700">
            My Activity
          </button>
        </div>

        <button className="mt-8 w-full bg-red-500 text-white py-2 rounded hover:bg-red-600">
          Logout
        </button>
      </div>
    </div>
  );
};

export default UserDashboard;