// src/components/Footer.jsx

import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import "./Footer.css"; // Optional for additional styling

function Footer() {
  return (
    <footer className="footer-section" style={{background: "#23272b", color: "#fff", paddingTop:32, paddingBottom:20}}>
      <div className="container" style={{display:"flex", flexWrap:"wrap", justifyContent: "space-between"}}>
        {/* Contact Us */}
        <div style={{minWidth:220, flex:1}}>
          <h5>Contact Us</h5>
          <p>123 Real Estate St, Kolkata, India</p>
          <p>Phone: +1 (234) 567-890</p>
          <p>Email: info@realestate.com</p>
        </div>

        {/* Quick Links */}
        <div style={{minWidth:180, flex:1, marginLeft:32}}>
          <h5>Quick Links</h5>
          <ul style={{listStyle:"none", padding:0, margin:0}}>
            <li><Link to="/" style={{color: "#fff"}}>Home</Link></li>
            <li><Link to="/about" style={{color: "#fff"}}>About</Link></li>
            <li><Link to="/properties" style={{color: "#fff"}}>Properties</Link></li>
            <li><Link to="/agents" style={{color: "#fff"}}>Agents</Link></li>
            <li><Link to="/contact" style={{color: "#fff"}}>Contact Us</Link></li>
          </ul>
        </div>

        {/* Follow Us */}
        <div style={{minWidth:180, flex:1, marginLeft:32}}>
          <h5>Follow Us</h5>
          <div style={{display:"flex", gap:"18px"}}>
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer" style={{color:"#fff", fontSize:"1.2em"}}>
              <FaFacebookF />
            </a>
            <a href="https://www.twitter.com" target="_blank" rel="noreferrer" style={{color:"#fff", fontSize:"1.2em"}}>
              <FaTwitter />
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" style={{color:"#fff", fontSize:"1.2em"}}>
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>
      <div style={{textAlign: "center", color: "#bbb", marginTop:32, fontSize:14}}>
        © 2025 Real Estate. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
