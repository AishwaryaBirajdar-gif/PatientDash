import React, { useState } from 'react';

const Organizations = () => {
  const [profile, setProfile] = useState({
    name: 'ABC',
    address: '',
    city: '',
    state: '',
    zipcode: '',
    email: 'abcde@gmail.com',
  });

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    console.log('Updating profile:', profile);
    
    // Placeholder for backend integration
    // try {
    //   const response = await fetch('/api/update-profile', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(profile),
    //   });
    //   if (response.ok) {
    //     alert('Profile updated successfully!');
    //   } else {
    //     alert('Failed to update profile.');
    //   }
    // } catch (error) {
    //   console.error('Error:', error);
    //   alert('An error occurred. Please try again.');
    // }
  };

  const handleLogoUpdate = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('logo', file);

    console.log('Updating logo...');
    
    // Placeholder for backend integration
    // try {
    //   const response = await fetch('/api/update-logo', {
    //     method: 'POST',
    //     body: formData,
    //   });
    //   if (response.ok) {
    //     alert('Logo updated successfully!');
    //   } else {
    //     alert('Failed to update logo.');
    //   }
    // } catch (error) {
    //   console.error('Error:', error);
    //   alert('An error occurred. Please try again.');
    // }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Organizations</h2>
        <p className="text-gray-500">You can modify organization level details. Upload logo</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        {/* Update Logo Section */}
        <div className="bg-white p-6 rounded-lg shadow-md h-full">
          <h3 className="text-lg font-medium text-gray-700 mb-4">Update Logo</h3>
          <div className="border-2 border-dashed border-gray-300 rounded-md p-6 flex flex-col items-center justify-center space-y-4">
            <p className="text-gray-500 text-sm">To update logo, drag and drop your logo file on below given section</p>
            <div className="w-full h-32 bg-gray-100 rounded-md flex items-center justify-center text-gray-400">
              <input type="file" onChange={handleLogoUpdate} className="absolute inset-0 opacity-0 cursor-pointer" />
              <span>Drop your logo here</span>
            </div>
          </div>
        </div>

        {/* Profile Section */}
        <div className="bg-white p-6 rounded-lg shadow-md h-full">
          <h3 className="text-lg font-medium text-gray-700 mb-4">Profile</h3>
          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
              <input type="text" name="name" value={profile.name} onChange={handleProfileChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
            </div>
            <div>
              <label htmlFor="address" className="block text-sm font-medium text-gray-700">Address</label>
              <input type="text" name="address" value={profile.address} onChange={handleProfileChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
            </div>
            <div>
              <label htmlFor="city" className="block text-sm font-medium text-gray-700">City</label>
              <input type="text" name="city" value={profile.city} onChange={handleProfileChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
            </div>
            <div>
              <label htmlFor="state" className="block text-sm font-medium text-gray-700">State</label>
              <input type="text" name="state" value={profile.state} onChange={handleProfileChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
            </div>
            <div>
              <label htmlFor="zipcode" className="block text-sm font-medium text-gray-700">Zipcode</label>
              <input type="text" name="zipcode" value={profile.zipcode} onChange={handleProfileChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
              <input type="email" name="email" value={profile.email} onChange={handleProfileChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
            </div>
            <div className="flex justify-end pt-4">
              <button type="submit" className="py-2 px-4 rounded-md text-white bg-indigo-600 hover:bg-indigo-700">Update details</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Organizations;