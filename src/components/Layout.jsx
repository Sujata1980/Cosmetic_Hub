import React from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import './Layout.css';

const Layout = () => {
  return (
    <div className="layout-container">
        <Navbar />
        <div className="outlet-container">
             <Outlet /> {/*this will load others except Navbar and Footer */}
        </div>
        <Footer />
      
    </div>
  )
}

export default Layout
