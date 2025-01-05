import React, { useState } from "react";
import { Link } from "react-router-dom"; // Import Link from react-router-dom
import johnImage from "../../Images/doc1.jpeg";
import janeImage from "../../Images/doc2.jpeg";
import mikeImage from "../../Images/doc3.jpeg";
import emilyImage from "../../Images/doc4.jpeg";
import sarahImage from "../../Images/doc5.jpeg";
import robertImage from "../../Images/doc1.jpeg";

const doctors = [
  {
    id: 1,
    name: "Dr. John Doe",
    specialty: "Cardiology",
    qualification: "MBBS, MD",
    gender: "Male",
    location: "New York",
    experience: 15,
    image: johnImage,
  },
  {
    id: 2,
    name: "Dr. Jane Smith",
    specialty: "Neurology",
    qualification: "MBBS, PhD",
    gender: "Female",
    location: "San Francisco",
    experience: 10,
    image: janeImage,
  },
  {
    id: 3,
    name: "Dr. Mike Brown",
    specialty: "Orthopedics",
    qualification: "MBBS, MS",
    gender: "Male",
    location: "Chicago",
    experience: 8,
    image: mikeImage,
  },
  {
    id: 4,
    name: "Dr. Emily White",
    specialty: "Pediatrics",
    qualification: "MBBS, DCH",
    gender: "Female",
    location: "Boston",
    experience: 12,
    image: emilyImage,
  },
  {
    id: 5,
    name: "Dr. Sarah Johnson",
    specialty: "Dermatology",
    qualification: "MBBS, MD",
    gender: "Female",
    location: "Los Angeles",
    experience: 6,
    image: sarahImage,
  },
  {
    id: 6,
    name: "Dr. Robert Lee",
    specialty: "Psychiatry",
    qualification: "MBBS, MD",
    gender: "Male",
    location: "Seattle",
    experience: 20,
    image: robertImage,
  },
];

const DoctorsPage = () => {
  const [search, setSearch] = useState("");
  const [filterSpecialty, setFilterSpecialty] = useState("");
  const [filterLocation, setFilterLocation] = useState("");

  const filteredDoctors = doctors.filter(
    (doctor) =>
      doctor.name.toLowerCase().includes(search.toLowerCase()) &&
      (!filterSpecialty || doctor.specialty === filterSpecialty) &&
      (!filterLocation || doctor.location === filterLocation)
  );

  const uniqueLocations = [...new Set(doctors.map((doctor) => doctor.location))];

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        minHeight: "100vh", // Ensure full height
        position: "relative",
        backgroundImage: 'url("https://images.rawpixel.com/image_800/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvdjg3MC10YW5nLTMxXzEuanBn.jpg")', // Add your background image URL here
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Header */}
      <header
        style={{
          padding: "20px",
          textAlign: "center",
          backgroundColor: "#007bff",
          color: "white",
        }}
      >
        <h1>Find Your Doctor</h1>
        <p>Search for the best specialists around you</p>
      </header>

      {/* Filters */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          padding: "20px",
          gap: "20px",
        }}
      >
        <input
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            border: "1px solid #ddd",
            borderRadius: "5px",
            width: "250px",
          }}
        />
        <select
          value={filterSpecialty}
          onChange={(e) => setFilterSpecialty(e.target.value)}
          style={{
            padding: "10px",
            border: "1px solid #ddd",
            borderRadius: "5px",
            width: "200px",
          }}
        >
          <option value="">All Specialties</option>
          <option value="Cardiology">Cardiology</option>
          <option value="Neurology">Neurology</option>
          <option value="Orthopedics">Orthopedics</option>
          <option value="Pediatrics">Pediatrics</option>
          <option value="Dermatology">Dermatology</option>
          <option value="Psychiatry">Psychiatry</option>
        </select>
        <select
          value={filterLocation}
          onChange={(e) => setFilterLocation(e.target.value)}
          style={{
            padding: "10px",
            border: "1px solid #ddd",
            borderRadius: "5px",
            width: "200px",
          }}
        >
          <option value="">All Locations</option>
          {uniqueLocations.map((location) => (
            <option key={location} value={location}>
              {location}
            </option>
          ))}
        </select>
      </div>

      {/* Doctors Grid */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px",
          padding: "20px",
          alignItems: "center",
        }}
      >
        {filteredDoctors.map((doctor) => (
          <div
            key={doctor.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              overflow: "hidden",
              textAlign: "center",
              boxShadow: "0px 8px 15px rgba(0, 0, 0, 0.2)",
              transition: "transform 0.3s ease",
              maxWidth: "300px",
              width: "100%",
              padding: "15px",
              backgroundColor: "#fff", // Ensure cards have a white background to be visible
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <Link to={`/appointment/${doctor.id}`}>
              <img
                src={doctor.image}
                alt={doctor.name}
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                  margin: "0 auto",
                }}
              />
            </Link>
            <div style={{ padding: "15px" }}>
              <h2 style={{ color: "#007bff", margin: "10px 0" }}>{doctor.name}</h2>
              <p style={{ margin: "5px 0", fontSize: "1rem" }}>
                <strong>Specialty:</strong> {doctor.specialty}
              </p>
              <p style={{ margin: "5px 0", fontSize: "1rem" }}>
                <strong>Qualification:</strong> {doctor.qualification}
              </p>
              <p style={{ margin: "5px 0", fontSize: "1rem" }}>
                <strong>Experience:</strong> {doctor.experience} years
              </p>
              <p style={{ margin: "5px 0", fontSize: "1rem" }}>
                <strong>Location:</strong> {doctor.location}
              </p>
              <p style={{ margin: "5px 0", fontSize: "1rem" }}>
                <strong>Gender:</strong> {doctor.gender}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorsPage;
