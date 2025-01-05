import React, { useState } from 'react';

// Medicines data with their images and available stores
const medicines = [
  {
    name: 'Aspirin',
    image: 'https://images.unsplash.com/photo-1626716493137-b67fe9501e76?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YXNwaXJpbnxlbnwwfHwwfHx8MA%3D%3D',
    availableInStores: ['Store A', 'Store C'],
  },
  {
    name: 'Paracetamol',
    image: 'https://plus.unsplash.com/premium_photo-1664373622315-61c8ba4282a8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGFyYWNldGFtb2x8ZW58MHx8MHx8fDA%3D',
    availableInStores: ['Store B', 'Store A'],
  },
  {
    name: 'Ibuprofen',
    image: 'https://plus.unsplash.com/premium_photo-1670793333165-49f432507e34?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aWJ1cHJvZmVufGVufDB8fDB8fHww',
    availableInStores: ['Store A', 'Store B'],
  },
  {
    name: 'Cetirizine',
    image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2V0aXJpemluZSUyMG1lZGljaW5lfGVufDB8fDB8fHww',
    availableInStores: ['Store C'],
  },
  {
    name: 'Amoxicillin',
    image: 'https://media.istockphoto.com/id/2096790710/photo/generic-box-and-amoxicillin-antibiotic-pills-white-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=ejtx1o7tcwKTt-65BN-t4EtbVILxHAhRI5gmqzzRPOg=',
    availableInStores: ['Store B', 'Store A'],
  },
  {
    name: 'Metformin',
    image: 'https://th.bing.com/th/id/OIP.-QPb5deL25Hl6j_sG88pIQHaDs?w=330&h=174&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    availableInStores: ['Store A', 'Store C'],
  },
  {
    name: 'Omeprazole',
    image: 'https://th.bing.com/th/id/OIP.h-_OmFhcL0hx_mmtHnBh0AHaHa?w=180&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    availableInStores: ['Store B', 'Store C'],
  },
  {
    name: 'Loratadine',
    image: 'https://th.bing.com/th/id/OIP.3Aqw4Dzfn083waIoQBWLygHaHe?w=180&h=182&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    availableInStores: ['Store A'],
  },
  {
    name: 'Prednisone',
    image: 'https://th.bing.com/th/id/OIP.k34k8Bfz7yX0zPb3GfWXaAHaHa?w=160&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    availableInStores: ['Store B'],
  },
  {
    name: 'Ciprofloxacin',
    image: 'https://th.bing.com/th/id/OIP.kgE-vMI05s8uE5ey_fsaQQHaE8?w=274&h=183&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    availableInStores: ['Store A', 'Store C'],
  }
];

const MedicalStorePatient = () => {
  const [search, setSearch] = useState('');
  
  // Filter medicines based on search query
  const filteredMedicines = medicines.filter(medicine => 
    medicine.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-8">Find Medicines at Nearby Stores</h1>

      {/* Search Bar */}
      <div className="flex justify-center mb-8">
        <input 
          type="text" 
          placeholder="Search for a medicine..." 
          className="p-3 rounded-lg border border-gray-300 w-1/2"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Medicines List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMedicines.map((medicine, index) => (
          <div
            key={index}
            className="bg-white p-5 rounded-lg shadow-lg hover:shadow-2xl transition duration-300 transform hover:scale-105"
          >
            <img
              src={medicine.image}
              alt={medicine.name}
              className="w-full h-48 object-cover rounded-md mb-4"
            />
            <h2 className="text-xl font-semibold mb-2">{medicine.name}</h2>
            <p className="text-gray-500 mb-4">Available in the following stores:</p>
            <ul className="text-blue-500">
              {medicine.availableInStores.map((store, index) => (
                <li key={index} className="mb-1">{store}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MedicalStorePatient;
