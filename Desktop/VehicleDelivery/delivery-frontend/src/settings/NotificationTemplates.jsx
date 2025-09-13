import React, { useState, useEffect } from 'react';
import AddNotificationForm from './AddNotificationForm';

const mockNotifications = [
  { id: 1, name: 'Delivery Status Update' },
  { id: 2, name: 'Driver Assigned' },
];

const NotificationTemplates = () => {
  const [notifications, setNotifications] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    // Simulate fetching data from an API
    setTimeout(() => {
      setNotifications(mockNotifications);
      setLoading(false);
    }, 500);
  }, []);

  const handleAddNotification = async (newNotificationData) => {
    console.log('Adding new notification template:', newNotificationData);
    
    // Placeholder for backend integration
    // try {
    //   const response = await fetch('/api/push-notifications', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(newNotificationData),
    //   });
    //   const data = await response.json();
    //   if (response.ok) {
    //     setNotifications([...notifications, data]);
    //     setShowForm(false);
    //     alert('Notification template added successfully!');
    //   } else {
    //     alert('Failed to add notification template.');
    //   }
    // } catch (error) {
    //   console.error('Error:', error);
    //   alert('An error occurred. Please try again.');
    // }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Push Notification - Template</h2>
        <p className="text-gray-500">You can create push notification template for sending message</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-700">Notification</h3>
            {!showForm && (
              <button onClick={() => setShowForm(true)} className="bg-green-500 text-white py-2 px-4 rounded-md">
                Add New
              </button>
            )}
          </div>
          <table className="min-w-full divide-y divide-gray-200 border border-gray-200">
            <thead>
              <tr className="bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <th className="px-6 py-3">#</th>
                <th className="px-6 py-3">Template Name</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {notifications.map((notification, index) => (
                <tr key={notification.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{index + 1}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{notification.name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          {showForm ? (
            <AddNotificationForm onAddNotification={handleAddNotification} onCancel={() => setShowForm(false)} />
          ) : (
            <>
              <h3 className="text-lg font-medium text-gray-700 mb-3">Add New Notification</h3>
              <p className="text-gray-500 text-sm">Click "Add New" to display the form.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationTemplates;