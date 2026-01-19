import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header style={{background:"#333", padding:"15px", color:"#fff", display:"flex", justifyContent:"space-between"}}>
      <h2>BookStore</h2>
      <nav>
        <Link to="/" style={{color:"#fff", margin:"0 10px"}}>Home</Link>
        <Link to="/cart" style={{color:"#fff", margin:"0 10px"}}>Cart</Link>
      </nav>
    </header>
  );
};

export default Header;
