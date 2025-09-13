// src/vehicles/VehicleList.jsx

import React, { useState, useEffect } from 'react';

// Mock data for vehicles and groups
const mockVehicles = [
  {
    id: 1, serialNumber: '#113', licenseNumber: 'TN01AA1234', name: 'Van 1', phone: '9876543210', email: 'van1@example.com', speedLimit: 100, groupId: 1, gpsTracking: 'yes', status: 'active',
  },
];
const mockGroups = [
  { id: 1, name: 'Main Fleet' },
  { id: 2, name: 'Delivery Vans' },
  { id: 3, name: 'Service Vehicles' },
];

const VehicleList = () => {
  const [vehicles, setVehicles] = useState([]);
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formFields, setFormFields] = useState({
    serialNumber: '',
    licenseNumber: '',
    name: '',
    phone: '',
    email: '',
    speedLimit: '',
    groupId: '',
    gpsTracking: 'yes',
    status: 'active',
  });

  useEffect(() => {
    setLoading(true);
    // Simulate fetching both vehicles and groups
    setTimeout(() => {
      setVehicles(mockVehicles);
      setGroups(mockGroups);
      setLoading(false);
    }, 500);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormFields({ ...formFields, [name]: value });
  };

  const handleAddVehicle = (e) => {
    e.preventDefault();
    const newVehicle = {
      ...formFields,
      id: vehicles.length > 0 ? Math.max(...vehicles.map(v => v.id)) + 1 : 1,
    };
    setVehicles([...vehicles, newVehicle]);
    setFormFields({
      serialNumber: '', licenseNumber: '', name: '', phone: '', email: '', speedLimit: '',
      groupId: '', gpsTracking: 'yes', status: 'active',
    });
    alert('Vehicle added successfully!');
  };

  if (loading) return <div className="text-center p-6">Loading vehicles and groups...</div>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Vehicles</h2>
        <p className="text-gray-500">You can manage all activity related to vehicles</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Vehicle List Section (The table) */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-700">Vehicle List</h3>
            <button className="bg-green-500 text-white py-2 px-4 rounded-md">
              Add New Vehicle
            </button>
          </div>
          <table className="min-w-full divide-y divide-gray-200 border border-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">#</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vehicle Info</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">GPS</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Max Speed</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {vehicles.map((vehicle, index) => (
                <tr key={vehicle.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{index + 1}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${vehicle.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {vehicle.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{vehicle.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{vehicle.phone}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{vehicle.gpsTracking}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{vehicle.speedLimit}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    {/* Placeholder for action buttons */}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Add New Vehicle Form */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-medium text-gray-700 mb-3">Add New Vehicle</h3>
          <form onSubmit={handleAddVehicle} className="space-y-4">
            {/* Input fields */}
            <div><label htmlFor="serialNumber" className="block text-sm font-medium text-gray-700">Serial Number</label><input type="text" name="serialNumber" value={formFields.serialNumber} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm sm:text-sm" /></div>
            <div><label htmlFor="licenseNumber" className="block text-sm font-medium text-gray-700">License Number</label><input type="text" name="licenseNumber" value={formFields.licenseNumber} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm sm:text-sm" /></div>
            <div><label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label><input type="text" name="name" value={formFields.name} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm sm:text-sm" /></div>
            <div><label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone</label><input type="text" name="phone" value={formFields.phone} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm sm:text-sm" /></div>
            <div><label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label><input type="email" name="email" value={formFields.email} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm sm:text-sm" /></div>
            <div><label htmlFor="speedLimit" className="block text-sm font-medium text-gray-700">Speed Limit</label><input type="number" name="speedLimit" value={formFields.speedLimit} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm sm:text-sm" /></div>

            {/* Dropdowns */}
            <div><label htmlFor="groupId" className="block text-sm font-medium text-gray-700">Group</label><select name="groupId" value={formFields.groupId} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm sm:text-sm"><option value="">Select a Group</option>{groups.map(group => (<option key={group.id} value={group.id}>{group.name}</option>))}</select></div>
            <div><label htmlFor="gpsTracking" className="block text-sm font-medium text-gray-700">GPS Tracking</label><select name="gpsTracking" value={formFields.gpsTracking} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm sm:text-sm"><option value="yes">Yes</option><option value="no">No</option></select></div>
            <div><label htmlFor="status" className="block text-sm font-medium text-gray-700">Status</label><select name="status" value={formFields.status} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm sm:text-sm"><option value="active">Active</option><option value="inactive">Inactive</option></select></div>

            <div className="flex justify-end space-x-3">
              <button type="button" className="py-2 px-4 rounded-md text-gray-700 bg-gray-200">Cancel</button>
              <button type="submit" className="py-2 px-4 rounded-md text-white bg-indigo-600">Add Vehicle</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default VehicleList;