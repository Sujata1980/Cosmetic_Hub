import React from 'react'
import './Navbar.css';
import { IoBagHandle } from "react-icons/io5";
import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
const {cartCount} = useCart();


  
  return (
    
    <nav className='navbar'>
        <h3 style={{fontStyle:"italic"}}><NavLink to="/" className="nav-link">Angel</NavLink></h3>
        <ul>
            <li><NavLink to="/lipcare" className="nav-link">LipCare</NavLink></li>
            <li><NavLink to="/skincare" className="nav-link">SkinCare</NavLink></li>
            <li><NavLink to="/eyecare" className="nav-link">EyeCare</NavLink></li>
            <li><NavLink to="/nailcare" className="nav-link">NailCare</NavLink></li>
            <li><NavLink to="/moisture" className="nav-link">Moisture</NavLink></li>
        </ul>
        <div className="cart-icon">
          <NavLink to="/cart">
          <IoBagHandle size={30} style={{marginTop:"17px",cursor:'pointer',color:'white'}}/>
          <span className="cart-count">{cartCount}</span> 
          </NavLink> 
        </div>
    </nav>
    
  )
}

export default Navbar
