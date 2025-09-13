// src/users/ClientManagement.jsx

import React, { useState, useEffect } from "react";
import AddClientForm from "./AddClientForm";

// Mock data for initial clients
const mockClients = [
  { id: 1, name: 'John Doe', phone: '987-654-3210' },
  { id: 2, name: 'Jane Smith', phone: '123-456-7890' },
];

const ClientManagement = () => {
  const [clients, setClients] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    // Simulate fetching data from an API
    setTimeout(() => {
      setClients(mockClients);
      setLoading(false);
    }, 500);
  }, []);

  const handleAddClient = (newClientData) => {
    console.log('Adding new client:', newClientData);
    
    const newId = clients.length > 0 ? Math.max(...clients.map(c => c.id)) + 1 : 1;
    const newClient = {
      id: newId,
      name: `${newClientData.firstName} ${newClientData.lastName}`,
      phone: newClientData.phone,
    };
    setClients([...clients, newClient]);
    setShowForm(false);
    alert('Client added successfully!');
  };

  const handleDeleteClient = (id) => {
    setClients(clients.filter(client => client.id !== id));
    alert('Client deleted!');
  };

  if (loading) {
    return <div className="text-center p-6">Loading clients...</div>;
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Clients</h2>
        <p className="text-gray-500">Manage all clients related activity</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-700">Clients List</h3>
            {!showForm && (
              <button onClick={() => setShowForm(true)} className="bg-green-500 text-white py-2 px-4 rounded-md">
                Add New Client
              </button>
            )}
          </div>
          <table className="min-w-full divide-y divide-gray-200 border border-gray-200">
            <thead>
              <tr className="bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <th className="px-6 py-3">#</th>
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Phone</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {clients.map((client, index) => (
                <tr key={client.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{index + 1}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{client.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{client.phone}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button onClick={() => handleDeleteClient(client.id)} className="text-red-600 hover:text-red-900">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 inline-block" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm6 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" /></svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          {showForm ? (
            <AddClientForm onAddClient={handleAddClient} onCancel={() => setShowForm(false)} />
          ) : (
            <>
              <h3 className="text-lg font-medium text-gray-700 mb-3">Add New Client</h3>
              <p className="text-gray-500 text-sm">Click "Add New Client" to display the form.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClientManagement;