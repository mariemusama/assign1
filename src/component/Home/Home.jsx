import React from 'react'
import Navbar from '../Navbar/Navbar';
import '../Navbar/Navbar.css';
import Footer from './../footer/Footer';



export default function Home() {
  return (
    <>
    <Navbar />
    <div>
        <div className="body">
            <div className="container ">
                <div className="im py-5 ">
                <img src="	https://routeegy.github.io/startFramework/assets/images/avataaars.svg" alt="" className=' pic-home  mt-5 py-4' />
          <h1 className=' text1 text-center '>START FRAMEWORK</h1>
          <div className="unit-home">
          <div className="line d-flex d-block"></div>
            <div className=' star'>★</div>
          <div className="line d-block "></div>
          </div>
          </div>
          <p className='text-center m-5'>Graphic Artist - Web Designer - Illustrator.</p>
    </div>
            
        </div>
    </div>

   <Footer /> 
   </>
  )
}
