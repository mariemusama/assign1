
import './App.css'
import React from 'react'
import Home from './component/Home/Home'
import About from './component/About/About'
import Contact from './component/Contact/contact'
import Protofilo from './component/Protofilo/Protofilo'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Navbar from './component/Navbar/Navbar';

 const router = createBrowserRouter([
  {index:true ,  element: <Home />},
  {path: 'about', element: <About />},
  {path: 'contact', element: <Contact />},
  {path: 'protofilo', element: <Protofilo />},
  {path: '*', element: <div className=' bg-danger-subtle  d-flex vh-100  '>
  </div>
  }, // Fallback route
  
]);


export default function App() {
  

  return (
    <>
     <RouterProvider router={router}/>
     
    </>
  )
}


