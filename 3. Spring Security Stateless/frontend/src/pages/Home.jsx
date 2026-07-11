import { Link } from "react-router-dom";
import { ShieldCheck, Lock, UserPlus } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* Navbar */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-blue-600">
            Spring Security
          </h1>

          <div className="flex gap-4">
            <Link
              to="/login"
              className="px-5 py-2 rounded-lg border border-blue-600 text-blue-600 font-medium hover:bg-blue-50 transition"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="px-5 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
            >
              Register
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div>

            <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-medium">
              Spring Boot + Spring Security
            </span>

            <h2 className="text-5xl font-bold text-gray-900 mt-6 leading-tight">
              Secure Authentication
              <br />
              made simple.
            </h2>

            <p className="mt-6 text-lg text-gray-600 leading-8">
              This project demonstrates authentication and authorization using
              Spring Security, JWT, Role-Based Access Control, and secure REST
              APIs.
            </p>

            <div className="mt-10 flex gap-4">
              <Link
                to="/login"
                className="bg-blue-600 text-white px-7 py-3 rounded-lg hover:bg-blue-700 transition font-medium"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="border border-blue-600 text-blue-600 px-7 py-3 rounded-lg hover:bg-blue-50 transition font-medium"
              >
                Register
              </Link>
            </div>
          </div>

          {/* Right */}
          <div className="bg-white rounded-2xl shadow-lg p-8">

            <div className="space-y-6">

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <ShieldCheck className="text-blue-600" size={26} />
                </div>

                <div>
                  <h3 className="font-semibold text-lg">
                    Secure Authentication
                  </h3>

                  <p className="text-gray-600 mt-1">
                    Login using Spring Security with JWT authentication.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                  <Lock className="text-green-600" size={26} />
                </div>

                <div>
                  <h3 className="font-semibold text-lg">
                    Protected APIs
                  </h3>

                  <p className="text-gray-600 mt-1">
                    Access secured endpoints using bearer tokens.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                  <UserPlus className="text-purple-600" size={26} />
                </div>

                <div>
                  <h3 className="font-semibold text-lg">
                    User Registration
                  </h3>

                  <p className="text-gray-600 mt-1">
                    Create an account and start using secure APIs instantly.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>

      </section>

      {/* Footer */}

      <footer className="border-t bg-white">
        <div className="max-w-7xl mx-auto px-6 py-6 text-center text-gray-500">
          © {new Date().getFullYear()} Spring Security Demo | React +
          Spring Boot
        </div>
      </footer>

    </div>
  );
}