// src/components/VehicleReport.jsx
import React from "react";

const VehicleReport = () => {
  return (
    <div className="bg-white shadow rounded p-6">
      <h2 className="text-xl font-semibold mb-4">Track / Report</h2>
      <div className="flex flex-col md:flex-row gap-6 mb-4">
        {/* Total Vehicles */}
        <div className="flex-1 bg-yellow-50 p-4 rounded-md text-center">
          <p className="text-3xl font-bold text-yellow-600">0</p>
          <p className="text-sm text-gray-600">Total Vehicles</p>
        </div>
        {/* On Road */}
        <div className="flex-1 bg-green-50 p-4 rounded-md text-center">
          <p className="text-3xl font-bold text-green-600">0</p>
          <p className="text-sm text-gray-600">On Road</p>
        </div>
        {/* Parked */}
        <div className="flex-1 bg-blue-50 p-4 rounded-md text-center">
          <p className="text-3xl font-bold text-blue-600">0</p>
          <p className="text-sm text-gray-600">Parked</p>
        </div>
        {/* Idle */}
        <div className="flex-1 bg-red-50 p-4 rounded-md text-center">
          <p className="text-3xl font-bold text-red-600">0</p>
          <p className="text-sm text-gray-600">Idle</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-100 p-4 rounded-md h-96 flex items-center justify-center text-gray-400">
          <p>Map Placeholder</p>
        </div>
        <div className="bg-gray-100 p-4 rounded-md h-96 flex items-center justify-center text-gray-400">
          <p>Chart Placeholder</p>
        </div>
      </div>
    </div>
  );
};

export default VehicleReport;