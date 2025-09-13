import React, { useState } from 'react';

const AddEmailTemplate = ({ onAddTemplate, onCancel }) => {
  const [formFields, setFormFields] = useState({
    name: '',
    subject: '',
    emailContent: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormFields({ ...formFields, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddTemplate(formFields);
    setFormFields({ name: '', subject: '', emailContent: '' });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md h-full">
      <h3 className="text-lg font-medium text-gray-700 mb-4">Add New Email Template</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
          <input type="text" name="name" value={formFields.name} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
        </div>
        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-gray-700">Subject</label>
          <input type="text" name="subject" value={formFields.subject} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
        </div>
        <div>
          <label htmlFor="emailContent" className="block text-sm font-medium text-gray-700">Email Content</label>
          <textarea name="emailContent" value={formFields.emailContent} onChange={handleInputChange} rows="4" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"></textarea>
        </div>
        <div className="flex justify-end space-x-3 mt-6">
          <button type="button" onClick={onCancel} className="py-2 px-4 rounded-md text-gray-700 bg-gray-200 hover:bg-gray-300">Cancel</button>
          <button type="submit" className="py-2 px-4 rounded-md text-white bg-indigo-600 hover:bg-indigo-700">Add New</button>
        </div>
      </form>
    </div>
  );
};

export default AddEmailTemplate;