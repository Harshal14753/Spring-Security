import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock } from "lucide-react";
import { login } from "../service/AuthService";

export default function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  // Handle Input Change
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Handle Login
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      alert("Please fill all the fields.");
      return;
    }

    try {
      setLoading(true);

      const response = await login(formData);

      console.log("Login Response:", response);

      // Store JWT Token
      if (response.accessToken) {
        console.log("Storing access token:", response.accessToken);
        localStorage.setItem("accessToken", response.accessToken);
      }

      // Store User Data (Optional)
      // if (response.user) {
      //   localStorage.setItem("user", JSON.stringify(response.user));
      // }

      alert(response.message || "Login Successful.");
      console.log("User Role:", response.role);

      if (response.role) {
        localStorage.setItem("Role", response.role);
      }

      if (response.role === "ROLE_ADMIN") {
        navigate("/admin/dashboard");
      } else {
        navigate("/user/dashboard");
      }

    } catch (error) {
      console.error(error);

      alert(
        error?.response?.data?.message ||
        "Invalid Email or Password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-center text-blue-600">
          Login
        </h1>

        <p className="text-gray-500 text-center mt-2">
          Sign in to your account
        </p>

        <form
          onSubmit={handleLogin}
          className="mt-8 space-y-5"
        >

          {/* Email */}

          <div>

            <label className="font-medium text-gray-700">
              Email
            </label>

            <div className="relative mt-2">

              <Mail
                size={20}
                className="absolute left-3 top-3 text-gray-400"
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
                className="w-full border rounded-lg py-3 pl-10 pr-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />

            </div>

          </div>

          {/* Password */}

          <div>

            <label className="font-medium text-gray-700">
              Password
            </label>

            <div className="relative mt-2">

              <Lock
                size={20}
                className="absolute left-3 top-3 text-gray-400"
              />

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                className="w-full border rounded-lg py-3 pl-10 pr-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />

            </div>

          </div>

          {/* Login Button */}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="text-center mt-6 text-gray-600">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-blue-600 font-semibold hover:underline"
          >
            Register
          </Link>
        </p>

      </div>

    </div>
  );
}