import React from 'react'
import Navbar from '../Navbar/Navbar'
import '../Navbar/Navbar.css';
import Footer from '../footer/Footer'



export default function About() {
  return (
    <>
    <Navbar />
   
    <div>
      <div className="body">
            <div className="container my-5  p-5  ">
               <h1 className=' py-3'>ABOUT COMPONENT</h1>
          <div className="unit-home">
          <div className="line d-flex d-block"></div>
          <div className=' star'>★</div>
          <div className="line d-block ">
          </div>
    </div>
    <div className="container p-5">
        <div className="row">
         <div className="card-about col-6">
            Freelancer is a free bootstrap theme created by Route. The download includes the complete source 
            files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
           </div>
           <div className="card-about col-6 ">
              Freelancer is a free bootstrap theme created by Route. The download includes the complete source
               files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customizatio
           </div>
           </div>
           </div>
    </div>
            </div>
        </div>
        <Footer/>
        </>

  )
}
