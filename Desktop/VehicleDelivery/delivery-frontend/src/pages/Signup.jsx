// src/pages/Signup.jsx
import React from "react";
import { Link } from "react-router-dom";

const Signup = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar */}
      <nav className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-center">
          <div className="flex items-center space-x-3">
            <img
              src="/logo192.png"
              alt="Logo"
              className="h-8 w-8 rounded-full"
            />
            <span className="font-semibold text-lg">Delivery Vehicle</span>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="flex-grow flex flex-col items-center justify-center">
        <h2 className="text-2xl font-semibold text-gray-700 mb-2">Login</h2>
        <p className="text-gray-500 mb-6">
          Please login into system to access delivery vehicle application
        </p>

        <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
          <h3 className="text-lg font-medium mb-4 text-center">
            Please provide information below so we can register you.
          </h3>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Provide your business name"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="email"
              placeholder="Provide your email address"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="text"
              placeholder="Name"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="password"
              placeholder="Re Enter Password"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <div className="flex justify-between items-center">
              <Link to="/login" className="text-indigo-600 hover:underline">
                Back to Login
              </Link>
              <button
                type="submit"
                className="bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700"
              >
                Register User
              </button>
            </div>
          </form>
        </div>
      </div>

      <footer className="text-center py-4 text-gray-500 text-sm">Copyright</footer>
    </div>
  );
};

export default Signup;
