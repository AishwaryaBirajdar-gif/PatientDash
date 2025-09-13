// src/pages/admin/DashboardContent.jsx
import React, { useState, useEffect } from "react";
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
import VehicleMap from "../../components/VehicleMap"; // Import the new map component

const DashboardContent = () => {
  const [failedDeliveryData, setFailedDeliveryData] = useState([]);
  const [thirtyDayReport, setThirtyDayReport] = useState([]);
  const [topDrivers, setTopDrivers] = useState([]);
  const [stats, setStats] = useState({ totalPackages: 0, delivered: 0, failed: 0, drivers: 0, vehicles: 0, users: 0 });
  const [latestDeliveries, setLatestDeliveries] = useState([]);
  const [vehicleLocations, setVehicleLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [
          failedDeliveryRes,
          thirtyDayReportRes,
          topDriversRes,
          statsRes,
          latestDeliveriesRes,
          vehicleLocationsRes,
        ] = await Promise.all([
          fetch('/api/reports/failed-deliveries'),
          fetch('/api/reports/30-day-summary'),
          fetch('/api/reports/top-drivers'),
          fetch('/api/stats'),
          fetch('/api/latest-deliveries'),
          fetch('/api/vehicles/locations'),
        ]);

        if (!failedDeliveryRes.ok || !thirtyDayReportRes.ok || !topDriversRes.ok || !statsRes.ok || !latestDeliveriesRes.ok || !vehicleLocationsRes.ok) {
            throw new Error('Failed to fetch data from one or more endpoints.');
        }

        const failedDeliveryData = await failedDeliveryRes.json();
        const thirtyDayReportData = await thirtyDayReportRes.json();
        const topDriversData = await topDriversRes.json();
        const statsData = await statsRes.json();
        const latestDeliveriesData = await latestDeliveriesRes.json();
        const vehicleLocationsData = await vehicleLocationsRes.json();

        setFailedDeliveryData(failedDeliveryData);
        setThirtyDayReport(thirtyDayReportData);
        setTopDrivers(topDriversData);
        setStats(statsData);
        setLatestDeliveries(latestDeliveriesData);
        setVehicleLocations(vehicleLocationsData);
        
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Failed to fetch dashboard data. Please check your backend APIs.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []); // The empty array makes sure this runs only once

  if (loading) {
    return <div className="p-6 text-center text-lg">Loading dashboard data...</div>;
  }

  if (error) {
    return <div className="p-6 text-center text-lg text-red-500">{error}</div>;
  }

  return (
    <>
      <h2 className="text-xl font-semibold mb-6">Dashboard</h2>
      {/* Top Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Failed Delivery - Reason */}
        <div className="bg-white shadow rounded p-4">
          <h3 className="text-sm font-medium mb-3">Failed Delivery - Reason</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={failedDeliveryData}>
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
            <LineChart data={thirtyDayReport}>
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
        <div className="bg-white shadow rounded p-4 h-52">
          <h3 className="text-sm font-medium mb-3">Vehicle Location</h3>
          <div className="h-full w-full">
            <VehicleMap vehicleLocations={vehicleLocations} />
          </div>
        </div>

        <div className="bg-white shadow rounded p-4">
          <h3 className="text-sm font-medium mb-3">Today Top 10 Driver Delivery Report</h3>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={topDrivers}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="driverName" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="deliveries" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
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
              <span className="font-semibold text-green-600">{stats.totalPackages}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Delivered</span>
              <span className="font-semibold text-indigo-600">{stats.delivered}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Failed Delivered</span>
              <span className="font-semibold text-red-600">{stats.failed}</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mt-4">
            <div className="bg-yellow-50 p-3 rounded text-center">
              <p className="text-lg font-bold text-yellow-600">{stats.drivers}</p>
              <p className="text-xs">Driver</p>
            </div>
            <div className="bg-indigo-50 p-3 rounded text-center">
              <p className="text-lg font-bold text-indigo-600">{stats.vehicles}</p>
              <p className="text-xs">Vehicle</p>
            </div>
            <div className="bg-green-50 p-3 rounded text-center">
              <p className="text-lg font-bold text-green-600">{stats.users}</p>
              <p className="text-xs">Users</p>
            </div>
          </div>
        </div>

        {/* Latest Delivery */}
        <div className="bg-white shadow rounded p-4">
          <h3 className="text-sm font-medium mb-3">Latest Delivery</h3>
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
              {latestDeliveries.length > 0 ? (
                latestDeliveries.map((delivery, index) => (
                  <tr key={delivery.id}>
                    <td className="px-2 py-1 border text-center">{index + 1}</td>
                    <td className="px-2 py-1 border">{delivery.code}</td>
                    <td className="px-2 py-1 border">{delivery.address}</td>
                    <td className="px-2 py-1 border">{delivery.status}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="px-2 py-4 text-center text-gray-400">No recent deliveries</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default DashboardContent;