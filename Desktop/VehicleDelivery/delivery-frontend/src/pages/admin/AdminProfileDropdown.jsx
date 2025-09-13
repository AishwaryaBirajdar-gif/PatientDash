// src/components/AdminProfileDropdown.jsx

import React, { useState, useRef, useEffect } from 'react';

const AdminProfileDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close the dropdown when clicking outside of it
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    console.log('Logging out...');
    // Add your logout logic here, like clearing tokens or redirecting
    // window.location.href = '/login';
    setIsOpen(false);
  };

  const handleUpdateProfile = () => {
    console.log('Navigating to Update Profile...');
    // Add navigation logic, e.g., using react-router-dom:
    // navigate('/settings/profile');
    setIsOpen(false);
  };

  const handleChangePassword = () => {
    console.log('Navigating to Change Password...');
    // Add navigation logic, e.g., using react-router-dom:
    // navigate('/settings/password');
    setIsOpen(false);
  };

  const handleSettings = () => {
    console.log('Navigating to Settings...');
    // Add navigation logic, e.g., using react-router-dom:
    // navigate('/settings');
    setIsOpen(false);
  };

  const handleMessageInbox = () => {
    console.log('Navigating to Message Inbox...');
    // Add navigation logic, e.g., navigate('/messages');
    setIsOpen(false);
  };

  const handleSupportTickets = () => {
    console.log('Navigating to Support Tickets...');
    // Add navigation logic, e.g., navigate('/support');
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <div>
        <button
          type="button"
          className="rounded-full w-10 h-10 overflow-hidden focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          onClick={toggleDropdown}
          aria-expanded={isOpen}
          aria-haspopup="true"
        >
          {/* You can replace this img with your user's profile picture */}
          <img src="https://via.placeholder.com/150" alt="Admin" className="w-full h-full object-cover" />
        </button>
      </div>

      {isOpen && (
        <div className="origin-top-right absolute right-0 mt-2 w-72 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none">
          <div className="p-4 rounded-t-md bg-blue-500 text-white" style={{ backgroundImage: "url(https://via.placeholder.com/300/4F46E5/FFFFFF?text=Background)", backgroundSize: 'cover', backgroundPosition: 'center' }}>
            <div className="flex items-center space-x-3">
              <div className="rounded-full w-12 h-12 overflow-hidden border-2 border-white">
                <img src="https://via.placeholder.com/150/818CF8/FFFFFF?text=Admin" alt="Admin" className="w-full h-full object-cover" />
              </div>
              <div>
                <p className="font-semibold">ABC</p>
                <p className="text-sm">Admin</p>
              </div>
            </div>
            <div className="text-right mt-2">
              <button
                onClick={handleLogout}
                className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded-full shadow-sm text-gray-700 bg-white hover:bg-gray-100"
              >
                Logout
              </button>
            </div>
          </div>
          <div className="py-1">
            <button onClick={handleUpdateProfile} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
              Update Profile
            </button>
            <button onClick={handleChangePassword} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
              Change Password
            </button>
            <button onClick={handleSettings} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
              Settings
            </button>
            <div className="grid grid-cols-2 border-t mt-2 pt-2">
              <button onClick={handleMessageInbox} className="flex flex-col items-center justify-center p-2 text-sm text-gray-700 hover:bg-gray-100">
                <svg className="h-6 w-6 text-yellow-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884zM18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" clipRule="evenodd" /></svg>
                <span className="mt-1 text-yellow-500">Message Inbox</span>
              </button>
              <button onClick={handleSupportTickets} className="flex flex-col items-center justify-center p-2 text-sm text-gray-700 hover:bg-gray-100">
                <svg className="h-6 w-6 text-pink-500" fill="currentColor" viewBox="0 0 20 20"><path d="M11 3a1 1 0 100 2h3a1 1 0 100-2h-3zM10 5a1 1 0 100 2h1a1 1 0 100-2h-1zM9 7a1 1 0 100 2h1a1 1 0 100-2h-1zM8 9a1 1 0 100 2h1a1 1 0 100-2h-1zM7 11a1 1 0 100 2h1a1 1 0 100-2h-1zM6 13a1 1 0 100 2h1a1 1 0 100-2h-1z" /><path fillRule="evenodd" d="M3 3h14a2 2 0 012 2v10a2 2 0 01-2 2H3a2 2 0 01-2-2V5a2 2 0 012-2zm0 2v10h14V5H3z" clipRule="evenodd" /></svg>
                <span className="mt-1 text-pink-500">Support Tickets</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProfileDropdown;