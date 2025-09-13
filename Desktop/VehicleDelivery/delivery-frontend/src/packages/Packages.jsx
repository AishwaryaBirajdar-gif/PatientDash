// src/packages/Packages.jsx

import React, { useState } from "react";
import AddPackageForm from "./AddPackageForm"; // Correct import path

const Packages = () => {
  const [showForm, setShowForm] = useState(false);

  const handleAddPackage = (newPackageData) => {
    // This is where you would handle the form submission, e.g., send to backend
    console.log('New package data:', newPackageData);
    // For now, we'll just hide the form after submission
    setShowForm(false);
    alert('Package added!');
  };

  return (
    <div className="bg-white shadow rounded p-6">
      <h2 className="text-xl font-semibold mb-4">Packages</h2>
      <div className="flex justify-between items-center mb-4">
        <h4 className="text-lg">All Packages</h4>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
          >
            Add New Package
          </button>
        )}
      </div>

      {showForm ? (
        <AddPackageForm onAddPackage={handleAddPackage} onCancel={() => setShowForm(false)} />
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border">
            <thead>
              <tr className="bg-gray-100 text-left text-gray-600 uppercase text-sm leading-normal">
                <th className="py-3 px-6 border-b border-gray-200">Package ID</th>
                <th className="py-3 px-6 border-b border-gray-200">Recipient Name</th>
                <th className="py-3 px-6 border-b border-gray-200">Status</th>
                <th className="py-3 px-6 border-b border-gray-200">Assigned Driver</th>
                <th className="py-3 px-6 border-b border-gray-200">Action</th>
              </tr>
            </thead>
            <tbody className="text-gray-600 text-sm font-light">
              <tr className="border-b border-gray-200 hover:bg-gray-100">
                <td className="py-3 px-6 whitespace-nowrap">#PKG12345</td>
                <td className="py-3 px-6">John Doe</td>
                <td className="py-3 px-6">
                  <span className="bg-yellow-200 text-yellow-600 py-1 px-3 rounded-full text-xs">
                    In Transit
                  </span>
                </td>
                <td className="py-3 px-6">Driver A</td>
                <td className="py-3 px-6">
                  <div className="flex item-center">
                    <button className="w-4 mr-2 transform hover:text-purple-500 hover:scale-110">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                    </button>
                    <button className="w-4 mr-2 transform hover:text-red-500 hover:scale-110">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Packages;