// src/components/Delivery.jsx

import React, { useState, useEffect } from "react";

// Mock data for initial trips, vehicles, and drivers
const mockTrips = [
  { id: 1, driver: 'Driver B', vehicle: 'Van 1', status: 'Delivered' },
];

const mockVehicles = [
  { id: 1, name: 'Van 1' },
  { id: 2, name: 'Truck 2' },
];

const mockDrivers = [
  { id: 1, name: 'Driver A' },
  { id: 2, name: 'Driver B' },
];

const Delivery = () => {
  const [trips, setTrips] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formFields, setFormFields] = useState({
    vehicleId: '',
    driverId: '',
  });

  // Simulate fetching data on component mount
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setTrips(mockTrips);
      setVehicles(mockVehicles);
      setDrivers(mockDrivers);
      setLoading(false);
    }, 500);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormFields({ ...formFields, [name]: value });
  };

  const handleAddTrip = (e) => {
    e.preventDefault();
    if (!formFields.vehicleId || !formFields.driverId) {
      alert('Please select both a vehicle and a driver.');
      return;
    }

    const newTrip = {
      id: trips.length > 0 ? Math.max(...trips.map(t => t.id)) + 1 : 1,
      driver: drivers.find(d => d.id === parseInt(formFields.driverId)).name,
      vehicle: vehicles.find(v => v.id === parseInt(formFields.vehicleId)).name,
      status: 'Pending',
    };
    setTrips([...trips, newTrip]);
    setFormFields({ vehicleId: '', driverId: '' });
    alert('Trip added successfully!');
  };

  if (loading) {
    return <div className="p-6 text-center">Loading data...</div>;
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Delivery</h2>
        <p className="text-gray-500">Add / Manage delivery van marked for delivery or on delivery</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        {/* Delivery Listing Table */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-700">Delivery Listing</h3>
            <button className="bg-green-500 text-white px-4 py-2 rounded-md">
              Add Trips
            </button>
          </div>
          <table className="min-w-full divide-y divide-gray-200 border border-gray-200">
            <thead>
              <tr className="bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <th className="px-6 py-3">#</th>
                <th className="px-6 py-3">Vehicle</th>
                <th className="px-6 py-3">Driver</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {trips.map((trip, index) => (
                <tr key={trip.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{index + 1}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{trip.vehicle}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{trip.driver}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${trip.status === 'Delivered' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                      {trip.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Add Trip Form */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-medium text-gray-700 mb-3">Add Trip</h3>
          <form onSubmit={handleAddTrip} className="space-y-4">
            <div>
              <label htmlFor="vehicle" className="block text-sm font-medium text-gray-700">Vehicle</label>
              <select name="vehicleId" value={formFields.vehicleId} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm sm:text-sm">
                <option value="">Search Vehicle</option>
                {vehicles.map(vehicle => (
                  <option key={vehicle.id} value={vehicle.id}>{vehicle.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="driver" className="block text-sm font-medium text-gray-700">Driver</label>
              <select name="driverId" value={formFields.driverId} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm sm:text-sm">
                <option value="">Search Driver</option>
                {drivers.map(driver => (
                  <option key={driver.id} value={driver.id}>{driver.name}</option>
                ))}
              </select>
            </div>
            <div className="flex justify-end space-x-3 mt-6">
              <button type="button" className="py-2 px-4 rounded-md text-gray-700 bg-gray-200 hover:bg-gray-300">Cancel</button>
              <button type="submit" className="py-2 px-4 rounded-md text-white bg-indigo-600 hover:bg-indigo-700">Add New</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Delivery;