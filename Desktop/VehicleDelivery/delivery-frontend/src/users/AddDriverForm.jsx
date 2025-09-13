// src/users/AddDriverForm.jsx

import React, { useState } from 'react';

const AddDriverForm = ({ onCancel, onAddDriver }) => {
  const [formFields, setFormFields] = useState({
    email: '',
    password: '',
    rePassword: '',
    firstName: '',
    lastName: '',
    phone: '',
    photo: null,
    status: 'active',
  });

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    setFormFields({
      ...formFields,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formFields.password !== formFields.rePassword) {
      alert("Passwords do not match!");
      return;
    }
    onAddDriver(formFields);
    // Optionally, reset the form after submission
    setFormFields({
      email: '',
      password: '',
      rePassword: '',
      firstName: '',
      lastName: '',
      phone: '',
      photo: null,
      status: 'active',
    });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-medium text-gray-700 mb-4">Add New Driver</h3>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-4">
          <h4 className="font-semibold">Login Information</h4>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" name="email" value={formFields.email} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
            <input type="password" name="password" value={formFields.password} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
          </div>
          <div>
            <label htmlFor="rePassword" className="block text-sm font-medium text-gray-700">Re-Password</label>
            <input type="password" name="rePassword" value={formFields.rePassword} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
          </div>
        </div>
        <div className="space-y-4">
          <div>
            <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">First Name</label>
            <input type="text" name="firstName" value={formFields.firstName} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
          </div>
          <div>
            <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">Last Name</label>
            <input type="text" name="lastName" value={formFields.lastName} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone</label>
            <input type="text" name="phone" value={formFields.phone} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
          </div>
          <div>
            <label htmlFor="photo" className="block text-sm font-medium text-gray-700">Photo</label>
            <input type="file" name="photo" onChange={handleInputChange} className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-gray-50 file:text-gray-700 hover:file:bg-gray-100" />
          </div>
          <div>
            <label htmlFor="status" className="block text-sm font-medium text-gray-700">Status</label>
            <select name="status" value={formFields.status} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm">
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
        <div className="col-span-1 md:col-span-2 flex justify-end space-x-3 mt-6">
          <button type="button" onClick={onCancel} className="py-2 px-4 rounded-md text-gray-700 bg-gray-200 hover:bg-gray-300">Cancel</button>
          <button type="submit" className="py-2 px-4 rounded-md text-white bg-indigo-600 hover:bg-indigo-700">Add New</button>
        </div>
      </form>
    </div>
  );
};

export default AddDriverForm;