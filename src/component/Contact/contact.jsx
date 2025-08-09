import React from 'react'
import Navbar from '../Navbar/Navbar'
import Footer from '../footer/Footer'
import '../Navbar/Navbar.css'

export default function contact() {
  return (
    <>
    <Navbar/>
    <div className=''>
      <div className="tittle m-5 p-5">
        <h1 className='tittle text-center'>conatct section</h1>
              <div className="unit-home">
          <div className="line2 d-flex d-block"></div>
          <div className=' star'>★</div>
          <div className="line2 d-block "></div>
          </div>
      </div>


      <div className="container my-input m-5  w-50 mx-auto ">
        <div class="form-floating mb-3 ">
  <input type="name" class="form-control border-0 border-bottom-5" id="floatingInput" placeholder="name@example.com"/>
  <label for="floatingInput " className='  '>userName</label>
</div>
        <div class="form-floating mb-3 ">
  <input type="number" class="form-control border-0 border-bottom-5" id="floatingInput" placeholder="name@example.com"/>
  <label for="floatingInput " className='  '>userAge</label>
</div>
        <div class="form-floating mb-3 ">
  <input type="email" class="form-control border-0 border-bottom-5" id="floatingInput" placeholder="name@example.com"/>
  <label for="floatingInput " className='  '>userEmail</label>
</div>
<div class="form-floating">
  <input type="password" class="form-control border-0" id="floatingPassword" placeholder="Password"/>
  <label for="floatingPassword">uesrPassword</label>
</div>
  <button type="button" class="btn btn-success  m-4">Success</button>
        </div> 


</div>
    <Footer/>
    </>
  )
}
