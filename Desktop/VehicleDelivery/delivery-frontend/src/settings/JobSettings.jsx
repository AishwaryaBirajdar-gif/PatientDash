import React, { useState } from 'react';

const JobSettings = () => {
  const [jobSettings, setJobSettings] = useState({
    emailNotification: false,
    pushNotification: false,
    gpsTracking: false,
  });

  const [notificationTemplates, setNotificationTemplates] = useState({
    onAcceptance: { email: '', push: '' },
    outForDelivery: { email: '', push: '' },
    markedForDelivery: { email: '', push: '' },
    deliveryComplete: { email: '', push: '' },
    failedDelivery: { email: '', push: '' },
  });

  const handleToggleChange = (e) => {
    const { name, checked } = e.target;
    setJobSettings({ ...jobSettings, [name]: checked });
  };

  const handleTemplateChange = (e, status) => {
    const { name, value } = e.target;
    setNotificationTemplates({
      ...notificationTemplates,
      [status]: { ...notificationTemplates[status], [name]: value },
    });
  };

  const handleUpdateDetails = async (e) => {
    e.preventDefault();
    console.log('Updating job settings:', { jobSettings, notificationTemplates });
    
    // Placeholder for backend integration
    // try {
    //   const response = await fetch('/api/update-job-settings', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ jobSettings, notificationTemplates }),
    //   });
    //   if (response.ok) {
    //     alert('Job settings updated successfully!');
    //   } else {
    //     alert('Failed to update job settings.');
    //   }
    // } catch (error) {
    //   console.error('Error:', error);
    //   alert('An error occurred. Please try again.');
    // }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Job Setting</h2>
        <p className="text-gray-500">You can manage job level settings</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        {/* Job Setting Toggles */}
        <div className="bg-white p-6 rounded-lg shadow-md h-full">
          <h3 className="text-lg font-medium text-gray-700 mb-4">Job Setting</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label htmlFor="emailNotification" className="text-sm font-medium text-gray-700">Email notification on status change</label>
              <input type="checkbox" name="emailNotification" checked={jobSettings.emailNotification} onChange={handleToggleChange} className="form-checkbox h-5 w-5 text-indigo-600 rounded-full" />
            </div>
            <div className="flex items-center justify-between">
              <label htmlFor="pushNotification" className="text-sm font-medium text-gray-700">Push notification on status change</label>
              <input type="checkbox" name="pushNotification" checked={jobSettings.pushNotification} onChange={handleToggleChange} className="form-checkbox h-5 w-5 text-indigo-600 rounded-full" />
            </div>
            <div className="flex items-center justify-between">
              <label htmlFor="gpsTracking" className="text-sm font-medium text-gray-700">Enable GPS Tracking</label>
              <input type="checkbox" name="gpsTracking" checked={jobSettings.gpsTracking} onChange={handleToggleChange} className="form-checkbox h-5 w-5 text-indigo-600 rounded-full" />
            </div>
          </div>
        </div>

        {/* Template For Notification */}
        <div className="bg-white p-6 rounded-lg shadow-md h-full">
          <h3 className="text-lg font-medium text-gray-700 mb-4">Template For Notification</h3>
          <form onSubmit={handleUpdateDetails} className="space-y-4">
            <div className="grid grid-cols-3 gap-2 text-sm font-medium text-gray-700 mb-2">
              <div className="col-span-1">On Acceptance</div>
              <select name="email" value={notificationTemplates.onAcceptance.email} onChange={(e) => handleTemplateChange(e, 'onAcceptance')} className="col-span-1 mt-1 block w-full rounded-md border-gray-300 shadow-sm">
                <option value="">---</option>
              </select>
              <select name="push" value={notificationTemplates.onAcceptance.push} onChange={(e) => handleTemplateChange(e, 'onAcceptance')} className="col-span-1 mt-1 block w-full rounded-md border-gray-300 shadow-sm">
                <option value="">---</option>
              </select>
            </div>
            {/* Repeat for other statuses */}
            <div className="grid grid-cols-3 gap-2 text-sm font-medium text-gray-700 mb-2">
              <div className="col-span-1">Out for delivery</div>
              <select name="email" value={notificationTemplates.outForDelivery.email} onChange={(e) => handleTemplateChange(e, 'outForDelivery')} className="col-span-1 mt-1 block w-full rounded-md border-gray-300 shadow-sm">
                <option value="">---</option>
              </select>
              <select name="push" value={notificationTemplates.outForDelivery.push} onChange={(e) => handleTemplateChange(e, 'outForDelivery')} className="col-span-1 mt-1 block w-full rounded-md border-gray-300 shadow-sm">
                <option value="">---</option>
              </select>
            </div>
            <div className="grid grid-cols-3 gap-2 text-sm font-medium text-gray-700 mb-2">
              <div className="col-span-1">Marked for delivery by driver</div>
              <select name="email" value={notificationTemplates.markedForDelivery.email} onChange={(e) => handleTemplateChange(e, 'markedForDelivery')} className="col-span-1 mt-1 block w-full rounded-md border-gray-300 shadow-sm">
                <option value="">---</option>
              </select>
              <select name="push" value={notificationTemplates.markedForDelivery.push} onChange={(e) => handleTemplateChange(e, 'markedForDelivery')} className="col-span-1 mt-1 block w-full rounded-md border-gray-300 shadow-sm">
                <option value="">---</option>
              </select>
            </div>
            <div className="grid grid-cols-3 gap-2 text-sm font-medium text-gray-700 mb-2">
              <div className="col-span-1">Delivery Complete</div>
              <select name="email" value={notificationTemplates.deliveryComplete.email} onChange={(e) => handleTemplateChange(e, 'deliveryComplete')} className="col-span-1 mt-1 block w-full rounded-md border-gray-300 shadow-sm">
                <option value="">---</option>
              </select>
              <select name="push" value={notificationTemplates.deliveryComplete.push} onChange={(e) => handleTemplateChange(e, 'deliveryComplete')} className="col-span-1 mt-1 block w-full rounded-md border-gray-300 shadow-sm">
                <option value="">---</option>
              </select>
            </div>
            <div className="grid grid-cols-3 gap-2 text-sm font-medium text-gray-700 mb-2">
              <div className="col-span-1">Failed Delivery</div>
              <select name="email" value={notificationTemplates.failedDelivery.email} onChange={(e) => handleTemplateChange(e, 'failedDelivery')} className="col-span-1 mt-1 block w-full rounded-md border-gray-300 shadow-sm">
                <option value="">---</option>
              </select>
              <select name="push" value={notificationTemplates.failedDelivery.push} onChange={(e) => handleTemplateChange(e, 'failedDelivery')} className="col-span-1 mt-1 block w-full rounded-md border-gray-300 shadow-sm">
                <option value="">---</option>
              </select>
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

export default JobSettings;