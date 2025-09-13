// src/packages/AddPackageForm.jsx

import React, { useState } from 'react';

const AddPackageForm = ({ onCancel, onAddPackage }) => {
  const [formFields, setFormFields] = useState({
    jobCode: '',
    name: '',
    address: '',
    city: '',
    state: '',
    zipcode: '',
    country: '',
    landmark: '',
    phone: '',
    email: '',
    weight: '',
    dimension: '',
    sendEmail: false,
    gpsTracking: false,
    deliveryDate: '',
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormFields({
      ...formFields,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddPackage(formFields);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-medium text-gray-700 mb-4">Add New Job</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="jobCode" className="block text-sm font-medium text-gray-700">Job Code</label>
            <input type="text" name="jobCode" value={formFields.jobCode} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
          </div>
          <div>
            <label htmlFor="weight" className="block text-sm font-medium text-gray-700">Weight</label>
            <input type="text" name="weight" value={formFields.weight} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
          </div>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
            <input type="text" name="name" value={formFields.name} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
          </div>
          <div>
            <label htmlFor="dimension" className="block text-sm font-medium text-gray-700">Dimension</label>
            <input type="text" name="dimension" value={formFields.dimension} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
          </div>
          <div>
            <label htmlFor="address" className="block text-sm font-medium text-gray-700">Address</label>
            <input type="text" name="address" value={formFields.address} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" placeholder="Enter a location" />
          </div>
          <div className="flex items-center space-x-2">
            <input type="checkbox" name="sendEmail" checked={formFields.sendEmail} onChange={handleInputChange} />
            <label htmlFor="sendEmail" className="text-sm font-medium text-gray-700">Send notification by email</label>
          </div>
          <div>
            <label htmlFor="city" className="block text-sm font-medium text-gray-700">City</label>
            <input type="text" name="city" value={formFields.city} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
          </div>
          <div className="flex items-center space-x-2">
            <input type="checkbox" name="gpsTracking" checked={formFields.gpsTracking} onChange={handleInputChange} />
            <label htmlFor="gpsTracking" className="text-sm font-medium text-gray-700">Enable GPS Tracking</label>
          </div>
          <div>
            <label htmlFor="state" className="block text-sm font-medium text-gray-700">State</label>
            <input type="text" name="state" value={formFields.state} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
          </div>
          <div>
            <label htmlFor="deliveryDate" className="block text-sm font-medium text-gray-700">Preferred Delivery Date</label>
            <input type="date" name="deliveryDate" value={formFields.deliveryDate} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
          </div>
          <div>
            <label htmlFor="zipcode" className="block text-sm font-medium text-gray-700">Zipcode</label>
            <input type="text" name="zipcode" value={formFields.zipcode} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
          </div>
          <div>
            <label htmlFor="country" className="block text-sm font-medium text-gray-700">Country</label>
            <input type="text" name="country" value={formFields.country} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
          </div>
          <div>
            <label htmlFor="landmark" className="block text-sm font-medium text-gray-700">Landmark</label>
            <input type="text" name="landmark" value={formFields.landmark} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone</label>
            <input type="text" name="phone" value={formFields.phone} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" name="email" value={formFields.email} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
          </div>
        </div>
        <div className="flex justify-end space-x-3 mt-6">
          <button type="button" onClick={onCancel} className="py-2 px-4 rounded-md text-gray-700 bg-gray-200 hover:bg-gray-300">Cancel</button>
          <button type="submit" className="py-2 px-4 rounded-md text-white bg-indigo-600 hover:bg-indigo-700">Add New</button>
        </div>
      </form>
    </div>
  );
};

export default AddPackageForm;