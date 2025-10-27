import React from "react";
import "./styles.css";

const ContactPage = () => {

const mapLink = "https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d3711.3741903867526!2d81.81414257472795!3d21.532219170297488!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e0!4m0!4m5!1s0x3a28f3002bea3277%3A0xe320e911aa93ed7!2sSwastik%20Minerals%2C%20Singhania%20Office%20Village%20Kohka%2C%20Tehsil%20Tilda%2C%20Chhattisgarh%20493114!3m2!1d21.532174899999998!2d81.8167173!5e0!3m2!1sen!2sin!4v1761580523285!5m2!1sen!2sin"

  return (
    <div className="contact-page">
      {/* LEFT GRID - Contact Info */}
      <div className="contact-info">
        <h2>Contact Information</h2>

        <div className="info-item">
          <h4>📞 Phone</h4>
          <p>+91 7415844010, +91 7000689421</p>
        </div>

        <div className="info-item">
          <h4>✉️ Email</h4>
          <p>singhaniajagdish@gmail.com</p>
        </div>

        <div className="info-item">
          <h4>📍 Location</h4>
          <p>Singhania Office</p>
          <p>Near Swastik Agro Industries</p>
          <p>Kohka, Tilda, Raipur, Chhattisgarh</p>
          <p>493114</p>
        </div>
      </div>

      {/* RIGHT GRID - Google Map */}
      <div className="map-container">
        <h2>Find Us on the Map</h2>
        <iframe
          title="Google Map"
          width="100%"
          src={mapLink}
          height="350"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
};

export default ContactPage;
