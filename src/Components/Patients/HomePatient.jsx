import React from "react";
import PatientNavbar from "../NavBar/PatientNavbar";
import { FaHeartbeat, FaUserMd, FaHandsHelping, FaPhone } from "react-icons/fa";
import "./HomePatient.css";

const HomePatient = () => {
  return (
    <div className="home-patient-container">
      <PatientNavbar />
      <header className="home-header">
        <h1 className="home-title">Aarogya Dwaar</h1>
        <p className="home-subtitle">Your Gateway to Health and Healing</p>
      </header>

      {/* Image and Info Section */}
      <div className="image-info-container">
        <div className="motivational-image-container">
          <img
            src="https://images.pexels.com/photos/11119419/pexels-photo-11119419.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=279.825&fit=crop&h=453.05"
            alt="Health Motivation"
            className="motivational-image"
          />
        </div>
        <div className="info-section">
          <h2 className="info-title">
            Choose from our wide range of Preventive Health Check Plans that are designed keeping your health needs in mind
          </h2>
          <p className="info-subtext">5000+ Expert | 22 Hospitals</p>
          <p className="info-contact">
            <FaPhone /> Call +91 92688 80303
          </p>
        </div>
      </div>

      {/* Quotes Section */}
      <section className="quotes-section">
        <h2 className="section-title">Inspiring Health Quotes</h2>
        <div className="quotes-container">
          <div className="quote-box">"Health is the greatest wealth."</div>
          <div className="quote-box">"An ounce of prevention is worth a pound of cure."</div>
          <div className="quote-box">"Your health is an investment, not an expense."</div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="healthcare-info">
        <h2 className="section-title">About Us</h2>
        <p className="info-text">
          Aarogya Dwaar is your trusted partner in health and healing. We provide comprehensive healthcare solutions tailored to your needs. Our team of professionals works tirelessly to ensure you receive the best care. Stay healthy, live better!
        </p>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2 className="section-title">Our Features</h2>
        <div className="features-container">
          <div className="feature">
            <FaHeartbeat className="feature-icon" />
            <h3>Holistic Care</h3>
            <p>Integrating mind, body, and spirit for complete wellness.</p>
          </div>
          <div className="feature">
            <FaUserMd className="feature-icon" />
            <h3>Expert Doctors</h3>
            <p>World-class specialists dedicated to your health.</p>
          </div>
          <div className="feature">
            <FaHandsHelping className="feature-icon" />
            <h3>Community Support</h3>
            <p>Building a healthier future together.</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <div className="faq-container">
          <details>
            <summary>How do I make an appointment?</summary>
            <p>You can make an appointment by clicking on the 'Book Now' button or by contacting us directly.</p>
          </details>
          <details>
            <summary>What insurance providers do you accept?</summary>
            <p>We accept most major insurance providers. For a detailed list, please contact us.</p>
          </details>
          <details>
            <summary>Can I reschedule or cancel my appointment?</summary>
            <p>Yes, you can reschedule or cancel your appointment with at least 24 hours' notice.</p>
          </details>
          <details>
            <summary>Is there parking available at your location?</summary>
            <p>Yes, free parking is available at our clinic location.</p>
          </details>
          <details>
            <summary>Do you offer telehealth consultations?</summary>
            <p>Yes, we offer telehealth consultations for some services. Contact us for more information.</p>
          </details>
          <details>
            <summary>Do I need a referral to book an appointment?</summary>
            <p>No, you do not need a referral to schedule an appointment with us.</p>
          </details>
        </div>
      </section>

      {/* Top Specialists Section */}
      <section className="specialists-section">
        <h2 className="section-title">Our Top Specialists</h2>
        <div className="specialists-container">
          <div className="specialist">
            <img
              src="https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Dr. John Doe"
              className="specialist-image"
            />
            <h3>Dr. John Doe</h3>
            <p>Cardiologist</p>
          </div>
          <div className="specialist">
            <img
              src="https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Dr. Jane Smith"
              className="specialist-image"
            />
            <h3>Dr. Jane Smith</h3>
            <p>Dermatologist</p>
          </div>
          <div className="specialist">
            <img
              src="https://cdn.pixabay.com/photo/2023/12/15/18/32/ai-generated-8451270_640.png"
              alt="Dr. AI Expert"
              className="specialist-image"
            />
            <h3>Dr. AI Expert</h3>
            <p>AI in Healthcare</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePatient;
