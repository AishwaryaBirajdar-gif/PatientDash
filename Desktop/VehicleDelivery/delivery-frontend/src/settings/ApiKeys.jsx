import React, { useState } from 'react';

const ApiKeys = () => {
  const [apiKeys, setApiKeys] = useState({
    googleMaps: '',
    reCaptcha: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setApiKeys({ ...apiKeys, [name]: value });
  };

  const handleUpdateKeys = async (e) => {
    e.preventDefault();
    console.log('Updating API keys:', apiKeys);
    
    // Placeholder for backend integration
    // try {
    //   const response = await fetch('/api/update-api-keys', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(apiKeys),
    //   });
    //   if (response.ok) {
    //     alert('API keys updated successfully!');
    //   } else {
    //     alert('Failed to update API keys.');
    //   }
    // } catch (error) {
    //   console.error('Error:', error);
    //   alert('An error occurred. Please try again.');
    // }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg shadow-md max-w-md w-full">
        <div className="mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Api Keys</h2>
          <p className="text-gray-500">You can manage API keys</p>
        </div>
        <form onSubmit={handleUpdateKeys}>
          <div className="space-y-4">
            <div>
              <label htmlFor="googleMaps" className="block text-sm font-medium text-gray-700">Google Map Keys</label>
              <input type="text" name="googleMaps" value={apiKeys.googleMaps} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
            </div>
            <div>
              <label htmlFor="reCaptcha" className="block text-sm font-medium text-gray-700">ReCaptcha Keys</label>
              <input type="text" name="reCaptcha" value={apiKeys.reCaptcha} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
            </div>
            <div className="flex justify-end">
              <button type="submit" className="py-2 px-4 rounded-md text-white bg-indigo-600 hover:bg-indigo-700">Update</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ApiKeys;