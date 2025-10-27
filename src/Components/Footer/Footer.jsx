import React from "react";
import "./styles.css"; // Optional if using plain CSS

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Quick Links Section */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/About">About Us</a></li>
            <li><a href="/Teams">Teams</a></li>
            <li><a href="/Contact">Contact Us</a></li>
          </ul>
        </div>

        {/* Contact Details Section */}
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p><strong>Address:</strong> Singhania Office, Near Swastik Agro Industries, Kohka, Tilda, Raipur, Chhattisgarh, 493114</p>
          <p><strong>Phone:</strong> +91 7415844010, +917000689421</p>
          <p><strong>Email:</strong> singhaniajagdish@gmail.com</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Swastik Minerals. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
