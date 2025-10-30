import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import "../App.css"
export default function MainHome() {
  return (
<>
<div>
  <nav className='nav-home'>
    <Link to="/" className='links mainlinks'>Tour Management System</Link>
    <div>
    <Link to="/userRegistration" className='links'>Sign Up/ </Link>
    <Link to="/userLogin" className='links'>Sign In</Link>
    </div>
  </nav>
</div>
  <Outlet className="main"/>
</>
  )
}
