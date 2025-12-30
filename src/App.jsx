import React from 'react'
import Navbar from './Components/Navbar'
import Header from './Components/Header'
import About from './Components/About'
import Project from './Components/Project'
import Testimonail from './Components/Testimonail'
import Contact from './Components/Contact'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'
import Footer from './Components/Footer'



const App = () => {
  return (
    <div className='w-full overflow-hidden'>
      <ToastContainer/>
      <Header/>
      <About/>
      <Project/>
      <Testimonail/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App