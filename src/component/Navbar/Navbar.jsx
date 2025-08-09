import React from 'react'
import './Navbar.css';
import { Link } from 'react-router-dom';
export default function Navbar() {
  return (
    <div>
        <nav className=" my-nav nav-pills navbar navbar-expand-lg   fixed-top ">
  <div className="container-fluid w-75 mx-auto">
    <Link className="navbar-brand text-white m-2" to="/">START FRAMEWORK</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
      <div className="navbar-nav ms-auto  mb-lg-0 d-flex gap-3"> 
        <Link className="nav-link fw-bold nav-item  text-white   " aria-current="page" to="/About">ABOUT</Link>
        <Link className="nav-link fw-bold  nav-item text-white   " to="/Protofilo">PROTFILO</Link>
        <Link className="nav-link fw-bold nav-item  text-white  " to="/Contact">CONTACT</Link> 
      </div>
    </div>
  </div>
</nav>
      
    </div>
  )
}
