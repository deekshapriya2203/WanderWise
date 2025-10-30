import React from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'

export default function UserMain() {
  const navigate= useNavigate();
  const handleLogout = (e) =>{
    e.preventDefault();
    if(window.confirm("Are You Sure You Want To Logout")){
      navigate("/")
    }
  }
  return (
    <>
      <nav className='nav nav-tabs nav-home user-nav'>
        <li className='oswald-uniquifier text-light links mainlinks'>TOUR MANAGEMENT SYSTEM</li>
        <Link to="/userMain/" className='text-light fw-bold nav-link'>Home</Link>
        <Link to="/userMain/viewTour" className='text-light fw-bold nav-link'>View Tour</Link> 
        
        <Link to="/userMain/uprofile" className='text-light fw-bold nav-link'>Profile</Link>
        <Link to="/userMain/logout"  className='text-light  fw-bold nav-link' onClick={handleLogout}>Logout</Link>
      </nav>
    <Outlet/>
    </>
  )
}
