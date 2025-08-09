import React from 'react'
import '../Navbar/Navbar.css';

export default function Footer() {
  return (
    <div>
      <div className="footer ">
        <div className="con-footer d-flex justify-content-between p-4">
            <div className="unit-footer m-4">
            <h5>LOCATION</h5>
            <p> 2215 John Daniel Drive </p>
            <p>Clark, MO 65243</p>
            </div>
            <div className="unit-footer m-4">
            <h5>AROUND THE WEB</h5>
            <p></p>
            </div>
            <div className="unit-footer m-4">
            <h5>ABOUT FREELANCER</h5>
            <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
            </div>
        </div>
        <div className="fff p-3">
       <p>Copyright © Your Website 2021</p>
        </div>
      </div>
    </div>
  )
}
