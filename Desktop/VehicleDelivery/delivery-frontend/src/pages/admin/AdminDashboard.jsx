// src/pages/admin/AdminDashboard.jsx
import React, { useState } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Routes, Route, Link } from "react-router-dom";

// Import all your components
import VehicleGroup from "../../vehicles/VehicleGroup";
import VehicleList from "../../vehicles/VehicleList";
import VehicleReport from "../../vehicles/VehicleReport";
import Packages from "../../packages/Packages";
import Delivery from "../../packages/Delivery";
import Messages from "../../packages/Messages";
import DriverManagement from "../../users/DriverManagement";
import StaffManagement from "../../users/StaffManagement";
import ClientManagement from "../../users/ClientManagements";
import AdminProfileDropdown from "./AdminProfileDropdown";

// Import placeholder components for settings pages
const OrganizationSettings = () => <div>Organization Settings Page</div>;
const JobSettings = () => <div>Job Settings Page</div>;
const NotificationTemplate = () => <div>Notification Template Page</div>;
const EmailTemplate = () => <div>Email Template Page</div>;
const Labels = () => <div>Labels Page</div>;
const CancelStatus = () => <div>Cancel Status Page</div>;
const APIKey = () => <div>API Key Page</div>;

const AdminDashboard = () => {
  const [vehicleMenuOpen, setVehicleMenuOpen] = useState(false);
  const [packagesMenuOpen, setPackagesMenuOpen] = useState(false);
  const [usersMenuOpen, setUsersMenuOpen] = useState(false);
  const [settingsMenuOpen, setSettingsMenuOpen] = useState(false);
  const [tutorialMenuOpen, setTutorialMenuOpen] = useState(false);

  // Dummy data for charts (re-added for context)
  const lineData = [
    { date: "08-10", value: 0.2 },
    { date: "08-12", value: 0.2 },
    { date: "08-14", value: 0.2 },
    { date: "08-16", value: 0.2 },
    { date: "08-18", value: 0.2 },
    { date: "08-20", value: 0.2 },
    { date: "08-22", value: 0.2 },
    { date: "08-24", value: 0.2 },
  ];

  const barData = [
    { reason: "Address Issue", count: 3 },
    { reason: "Customer Absent", count: 5 },
    { reason: "Other", count: 2 },
  ];

  const closeAllMenus = () => {
    setVehicleMenuOpen(false);
    setPackagesMenuOpen(false);
    setUsersMenuOpen(false);
    setSettingsMenuOpen(false);
    setTutorialMenuOpen(false);
  };

  const handleMenuClick = (setter, state) => {
    closeAllMenus();
    setter(!state);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Navbar */}
      <header className="h-14 bg-indigo-600 text-white flex items-center justify-between px-6 relative z-50">
        <div className="flex items-center gap-6">
          {/* Logo Placeholder */}
          <div className="bg-white w-8 h-8 rounded-md"></div>

          {/* Menu */}
          <nav className="flex items-center gap-6 text-sm relative">
            <Link to="/admin" className="hover:underline">
              Dashboards
            </Link>

            {/* Vehicles Dropdown */}
            <div className="relative">
              <button
                onClick={() => handleMenuClick(setVehicleMenuOpen, vehicleMenuOpen)}
                className="hover:underline flex items-center gap-1"
              >
                Vehicles
                <span className="text-xs">▼</span>
              </button>
              {vehicleMenuOpen && (
                <div className="absolute top-8 left-0 bg-white text-gray-800 shadow-lg rounded-md w-60 z-50">
                  <Link
                    to="/admin/vehicles/group"
                    className="block p-3 border-b hover:bg-gray-100 cursor-pointer"
                    onClick={() => closeAllMenus()}
                  >
                    <h4 className="font-medium">Group</h4>
                    <p className="text-xs text-gray-500">
                      Add / Edit / Delete new group. Assign vehicle to group
                    </p>
                  </Link>
                  <Link
                    to="/admin/vehicles/list"
                    className="block p-3 border-b hover:bg-gray-100 cursor-pointer"
                    onClick={() => closeAllMenus()}
                  >
                    <h4 className="font-medium">Vehicle</h4>
                    <p className="text-xs text-gray-500">
                      List / Add / Edit / Delete new vehicle to system
                    </p>
                  </Link>
                  <Link
                    to="/admin/vehicles/report"
                    className="block p-3 hover:bg-gray-100 cursor-pointer"
                    onClick={() => closeAllMenus()}
                  >
                    <h4 className="font-medium">Track / Report</h4>
                    <p className="text-xs text-gray-500">
                      Track / report your vehicle status
                    </p>
                  </Link>
                </div>
              )}
            </div>

            {/* Packages Dropdown */}
            <div className="relative">
              <button
                onClick={() => handleMenuClick(setPackagesMenuOpen, packagesMenuOpen)}
                className="hover:underline flex items-center gap-1"
              >
                Packages
                <span className="text-xs">▼</span>
              </button>
              {packagesMenuOpen && (
                <div className="absolute top-8 left-0 bg-white text-gray-800 shadow-lg rounded-md w-60 z-50">
                  <Link to="/admin/packages" className="block p-3 border-b hover:bg-gray-100 cursor-pointer" onClick={() => closeAllMenus()}>
                    <h4 className="font-medium">Packages</h4>
                    <p className="text-xs text-gray-500">List / Add / Edit / Delete packages</p>
                  </Link>
                  <Link to="/admin/packages/delivery" className="block p-3 border-b hover:bg-gray-100 cursor-pointer" onClick={() => closeAllMenus()}>
                    <h4 className="font-medium">Delivery</h4>
                    <p className="text-xs text-gray-500">Manage delivery status and details</p>
                  </Link>
                  <Link to="/admin/packages/messages" className="block p-3 hover:bg-gray-100 cursor-pointer" onClick={() => closeAllMenus()}>
                    <h4 className="font-medium">Messages</h4>
                    <p className="text-xs text-gray-500">Manage messages related to packages</p>
                  </Link>
                  <Link to="/admin/packages/today" className="block p-3 hover:bg-gray-100 cursor-pointer" onClick={() => closeAllMenus()}>
                    <h4 className="font-medium">Today</h4>
                    <p className="text-xs text-gray-500">View today's packages</p>
                  </Link>
                  <Link to="/admin/packages/calendar" className="block p-3 hover:bg-gray-100 cursor-pointer" onClick={() => closeAllMenus()}>
                    <h4 className="font-medium">Calendar</h4>
                    <p className="text-xs text-gray-500">View packages in calendar format</p>
                  </Link>
                  <Link to="/admin/packages/map" className="block p-3 hover:bg-gray-100 cursor-pointer" onClick={() => closeAllMenus()}>
                    <h4 className="font-medium">Map</h4>
                    <p className="text-xs text-gray-500">View package locations on a map</p>
                  </Link>
                </div>
              )}
            </div>

            {/* Users Dropdown */}
            <div className="relative">
              <button
                onClick={() => handleMenuClick(setUsersMenuOpen, usersMenuOpen)}
                className="hover:underline flex items-center gap-1"
              >
                Users
                <span className="text-xs">▼</span>
              </button>
              {usersMenuOpen && (
                <div className="absolute top-8 left-0 bg-white text-gray-800 shadow-lg rounded-md w-60 z-50">
                  <Link to="/admin/users/drivers" className="block p-3 border-b hover:bg-gray-100 cursor-pointer" onClick={() => closeAllMenus()}>
                    <h4 className="font-medium">Driver Management</h4>
                    <p className="text-xs text-gray-500">Manage all drivers</p>
                  </Link>
                  <Link to="/admin/users/staff" className="block p-3 border-b hover:bg-gray-100 cursor-pointer" onClick={() => closeAllMenus()}>
                    <h4 className="font-medium">Staff Management</h4>
                    <p className="text-xs text-gray-500">Manage all staff members</p>
                  </Link>
                  <Link to="/admin/users/clients" className="block p-3 hover:bg-gray-100 cursor-pointer" onClick={() => closeAllMenus()}>
                    <h4 className="font-medium">Client Management</h4>
                    <p className="text-xs text-gray-500">Manage all clients</p>
                  </Link>
                </div>
              )}
            </div>
            
            {/* Settings Dropdown (Corrected) */}
            <div className="relative">
              <button
                onClick={() => handleMenuClick(setSettingsMenuOpen, settingsMenuOpen)}
                className="hover:underline flex items-center gap-1"
              >
                Settings
                <span className="text-xs">▼</span>
              </button>
              {settingsMenuOpen && (
                <div className="absolute top-8 left-0 bg-white text-gray-800 shadow-lg rounded-md w-60 z-50">
                  <Link to="/admin/settings/organization" className="block p-3 border-b hover:bg-gray-100 cursor-pointer" onClick={() => closeAllMenus()}>
                    <h4 className="font-medium">Organization</h4>
                    <p className="text-xs text-gray-500">
                      Manage organization settings
                    </p>
                  </Link>
                  <Link to="/admin/settings/jobs" className="block p-3 border-b hover:bg-gray-100 cursor-pointer" onClick={() => closeAllMenus()}>
                    <h4 className="font-medium">Jobs</h4>
                    <p className="text-xs text-gray-500">
                      Manage job-related settings
                    </p>
                  </Link>
                  <Link to="/admin/settings/notification" className="block p-3 border-b hover:bg-gray-100 cursor-pointer" onClick={() => closeAllMenus()}>
                    <h4 className="font-medium">Notification Template</h4>
                    <p className="text-xs text-gray-500">
                      Edit notification templates
                    </p>
                  </Link>
                  <Link to="/admin/settings/email" className="block p-3 border-b hover:bg-gray-100 cursor-pointer" onClick={() => closeAllMenus()}>
                    <h4 className="font-medium">Email Template</h4>
                    <p className="text-xs text-gray-500">
                      Edit email templates
                    </p>
                  </Link>
                  <Link to="/admin/settings/labels" className="block p-3 border-b hover:bg-gray-100 cursor-pointer" onClick={() => closeAllMenus()}>
                    <h4 className="font-medium">Labels</h4>
                    <p className="text-xs text-gray-500">
                      Customize labels for your application
                    </p>
                  </Link>
                  <Link to="/admin/settings/cancel-status" className="block p-3 border-b hover:bg-gray-100 cursor-pointer" onClick={() => closeAllMenus()}>
                    <h4 className="font-medium">Cancel Status</h4>
                    <p className="text-xs text-gray-500">
                      Manage cancellation statuses
                    </p>
                  </Link>
                  <Link to="/admin/settings/api-key" className="block p-3 hover:bg-gray-100 cursor-pointer" onClick={() => closeAllMenus()}>
                    <h4 className="font-medium">API Key</h4>
                    <p className="text-xs text-gray-500">
                      Manage your API keys
                    </p>
                  </Link>
                </div>
              )}
            </div>
            
            {/* Tutorial Dropdown */}
            <div className="relative">
              <button
                onClick={() => handleMenuClick(setTutorialMenuOpen, tutorialMenuOpen)}
                className="hover:underline flex items-center gap-1"
              >
                Tutorial
                <span className="text-xs">▼</span>
              </button>
              {tutorialMenuOpen && (
                <div className="absolute top-8 left-0 bg-white text-gray-800 shadow-lg rounded-md w-60 z-50">
                  <div className="p-3 border-b hover:bg-gray-100 cursor-pointer">
                    <h4 className="font-medium">Driver Management</h4>
                    <p className="text-xs text-gray-500">
                      Tutorial on driver management
                    </p>
                  </div>
                  <div className="p-3 border-b hover:bg-gray-100 cursor-pointer">
                    <h4 className="font-medium">Vehicle Management</h4>
                    <p className="text-xs text-gray-500">
                      Tutorial on vehicle management
                    </p>
                  </div>
                  <div className="p-3 border-b hover:bg-gray-100 cursor-pointer">
                    <h4 className="font-medium">User Management</h4>
                    <p className="text-xs text-gray-500">
                      Tutorial on user management
                    </p>
                  </div>
                  <div className="p-3 border-b hover:bg-gray-100 cursor-pointer">
                    <h4 className="font-medium">Packages Management</h4>
                    <p className="text-xs text-gray-500">
                      Tutorial on packages management
                    </p>
                  </div>
                  <div className="p-3 border-b hover:bg-gray-100 cursor-pointer">
                    <h4 className="font-medium">Delivery Management</h4>
                    <p className="text-xs text-gray-500">
                      Tutorial on delivery management
                    </p>
                  </div>
                  <div className="p-3 border-b hover:bg-gray-100 cursor-pointer">
                    <h4 className="font-medium">Profile Management</h4>
                    <p className="text-xs text-gray-500">
                      Tutorial on profile management
                    </p>
                  </div>
                  <div className="p-3 hover:bg-gray-100 cursor-pointer">
                    <h4 className="font-medium">Settings</h4>
                    <p className="text-xs text-gray-500">
                      Tutorial on settings
                    </p>
                  </div>
                </div>
              )}
            </div>
          </nav>
        </div>

        {/* Search + Avatar */}
        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder="Search..."
            className="px-3 py-1 rounded-md text-gray-700 text-sm"
          />
          <AdminProfileDropdown />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <Routes>
          {/* Main Dashboard */}
          <Route path="/" element={<DashboardContent />} />
          
          {/* Vehicle Routes */}
          <Route path="vehicles/group" element={<VehicleGroup />} />
          <Route path="vehicles/list" element={<VehicleList />} />
          <Route path="vehicles/report" element={<VehicleReport />} />
          
          {/* Package Routes */}
          <Route path="packages" element={<Packages />} />
          <Route path="packages/delivery" element={<Delivery />} />
          <Route path="packages/messages" element={<Messages />} />
          
          {/* User Routes */}
          <Route path="users/drivers" element={<DriverManagement />} />
          <Route path="users/staff" element={<StaffManagement />} />
          <Route path="users/clients" element={<ClientManagement />} />

          {/* Settings Routes (New) */}
          <Route path="settings/organization" element={<OrganizationSettings />} />
          <Route path="settings/jobs" element={<JobSettings />} />
          <Route path="settings/notification" element={<NotificationTemplate />} />
          <Route path="settings/email" element={<EmailTemplate />} />
          <Route path="settings/labels" element={<Labels />} />
          <Route path="settings/cancel-status" element={<CancelStatus />} />
          <Route path="settings/api-key" element={<APIKey />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="h-12 bg-white border-t flex items-center px-6">
        <div className="text-gray-500 text-sm">© Delivery Vehicle System</div>
      </footer>
    </div>
  );
};

const DashboardContent = () => {
  const lineData = [
    { date: "08-10", value: 0.2 },
    { date: "08-12", value: 0.2 },
    { date: "08-14", value: 0.2 },
    { date: "08-16", value: 0.2 },
    { date: "08-18", value: 0.2 },
    { date: "08-20", value: 0.2 },
    { date: "08-22", value: 0.2 },
    { date: "08-24", value: 0.2 },
  ];

  const barData = [
    { reason: "Address Issue", count: 3 },
    { reason: "Customer Absent", count: 5 },
    { reason: "Other", count: 2 },
  ];
  return (
    <>
      <h2 className="text-xl font-semibold mb-6">Dashboard</h2>
      {/* Top Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Failed Delivery - Reason */}
        <div className="bg-white shadow rounded p-4">
          <h3 className="text-sm font-medium mb-3">Failed Delivery - Reason</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="reason" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#6366F1" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* 30 Day Report */}
        <div className="bg-white shadow rounded p-4">
          <h3 className="text-sm font-medium mb-3">30 Day Report</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#4F46E5" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Vehicle Location + Top Drivers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white shadow rounded p-4 h-52 flex items-center justify-center text-gray-400">
          Oops! Something went wrong. (Google Maps Placeholder)
        </div>

        <div className="bg-white shadow rounded p-4">
          <h3 className="text-sm font-medium mb-3">Today Top 10 Driver Delivery Report</h3>
          <div className="h-40 flex items-center justify-center text-gray-400">
            Chart Placeholder
          </div>
        </div>
      </div>

      {/* Stats + Latest Delivery */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Stats */}
        <div className="bg-white shadow rounded p-4">
          <h3 className="text-sm font-medium mb-3">Stats</h3>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>Total Packages</span>
              <span className="font-semibold text-green-600">0</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Delivered</span>
              <span className="font-semibold text-indigo-600">0</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Failed Delivered</span>
              <span className="font-semibold text-red-600">0</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mt-4">
            <div className="bg-yellow-50 p-3 rounded text-center">
              <p className="text-lg font-bold text-yellow-600">0</p>
              <p className="text-xs">Driver</p>
            </div>
            <div className="bg-indigo-50 p-3 rounded text-center">
              <p className="text-lg font-bold text-indigo-600">0</p>
              <p className="text-xs">Vehicle</p>
            </div>
            <div className="bg-green-50 p-3 rounded text-center">
              <p className="text-lg font-bold text-green-600">0</p>
              <p className="text-xs">Users</p>
            </div>
          </div>
        </div>

        {/* Latest Delivery */}
        <div className="bg-white shadow rounded p-4">
          <h3 className="text-sm font-medium mb-3">Lastest Delivery</h3>
          <table className="w-full text-sm border">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-2 py-1 border">#</th>
                <th className="px-2 py-1 border">Code</th>
                <th className="px-2 py-1 border">Address</th>
                <th className="px-2 py-1 border">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="px-2 py-1 border text-center">-</td>
                <td className="px-2 py-1 border">-</td>
                <td className="px-2 py-1 border">-</td>
                <td className="px-2 py-1 border">-</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;