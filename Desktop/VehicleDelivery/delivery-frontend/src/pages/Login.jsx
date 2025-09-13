// src/Login.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const validateEmail = (value) => {
    return /^\S+@\S+\.\S+$/.test(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter email and password.");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);

      // simulate backend delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // fake login check
      if (email === "admin@demo.com" && password === "admin123") {
        const fakeResponse = {
          token: "fake-jwt-token",
          user: { role: "admin", name: "Demo Admin" },
        };

        const { token, user } = fakeResponse;

        // Save token locally
        localStorage.setItem("token", token);
        if (remember) localStorage.setItem("remember", "1");

        // Redirect based on role
        if (user.role === "admin") navigate("/admin/dashboard");
        else if (user.role === "driver") navigate("/driver/dashboard");
        else navigate("/dashboard");
      } else {
        setError("Invalid credentials. Try admin@demo.com / admin123");
      }
    } catch (err) {
      setError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top gradient header */}
      <header className="h-14 bg-gradient-to-r from-indigo-600 to-purple-600 text-white flex items-center px-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-md bg-white/20 flex items-center justify-center">
            {/* simple logo */}
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 12L10 6L19 17"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span className="font-medium">Delivery Vehicle</span>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto grid grid-cols-12 gap-6 items-start">
          {/* Left title area */}
          <div className="col-span-12 md:col-span-4">
            <h2 className="text-2xl font-semibold border-l-4 border-indigo-400 pl-4">
              Login
            </h2>
            <p className="text-gray-500 mt-2">
              Please login into system to access Delivery Vehicle application
            </p>
          </div>

          {/* Right: login card */}
          <div className="col-span-12 md:col-span-8">
            <div className="max-w-md mx-auto bg-white rounded-md shadow-sm border border-gray-200">
              <div className="px-6 py-5">
                <h3 className="text-center text-lg font-medium mb-4">
                  Please sign in to your account below.
                </h3>

                {error && (
                  <div className="bg-red-50 border border-red-100 text-red-700 px-3 py-2 rounded mb-3">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-3">
                  <div>
                    <input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      type="email"
                      placeholder="Email here..."
                      className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-300"
                    />
                  </div>

                  <div>
                    <input
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      type="password"
                      placeholder="Password here..."
                      className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-300"
                    />
                  </div>

                  <div className="flex items-center justify-between mt-1">
                    <label className="inline-flex items-center text-sm text-gray-600">
                      <input
                        type="checkbox"
                        checked={remember}
                        onChange={(e) => setRemember(e.target.checked)}
                        className="form-checkbox h-4 w-4 text-indigo-600"
                      />
                      <span className="ml-2">Keep me logged in</span>
                    </label>

                    <a
                      href="/recover"
                      className="text-sm text-gray-500 hover:underline"
                    >
                      Recover Password
                    </a>
                  </div>

                  <div className="border-t mt-3 pt-3 flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      No account?{" "}
                      <a
                        href="/signup"
                        className="text-indigo-600 hover:underline"
                      >
                        Sign up now
                      </a>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="ml-4 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded shadow-sm disabled:opacity-60"
                    >
                      {loading ? "Logging in..." : "Login to dashboard"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="h-12 bg-white border-t flex items-center px-6">
        <div className="text-gray-500 text-sm">Copyright</div>
      </footer>
    </div>
  );
};

export default Login;
