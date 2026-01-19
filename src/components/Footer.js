import React from "react";

const Footer = () => {
  return (
    <footer style={{background:"#222", color:"#fff", padding:"20px", textAlign:"center"}}>
      <div>
        <h3>BookStore</h3>
        <p>Contact: 9345934842 | Instagram: @me_sannthoshhhhhh</p>
        <p>Email: info@bookstore.com</p>
        <div>
          <a href="https://instagram.com/me_sannthoshhhhhh" target="_blank" rel="noopener noreferrer" style={{color:"#fff", margin:"0 10px"}}>Instagram</a>
          <a href="#" style={{color:"#fff", margin:"0 10px"}}>Facebook</a>
          <a href="#" style={{color:"#fff", margin:"0 10px"}}>Twitter</a>
        </div>
        <p>&copy; 2026 BookStore. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
