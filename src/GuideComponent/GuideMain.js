import React from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import { CgProfile } from "react-icons/cg";
import "./guidemain.css"

export default function GuideMain() {
    const navigate = useNavigate();
    const handleLogout = (e) =>{
      e.preventDefault();
      if(window.confirm("Are You Sure You Want To Logout")){
        navigate("/")
      }
    }
    return (
        <>
            <div className='nav nav-tabs  navmine' id='navbaraline'>
                <h1 className='text-light guide-text'>Tour Management System</h1>
                <div className='nav-item'>
                    <Link to='/guidmain/' className='nav-link text-light fs-5 mx-5 '>Available Trips</Link>
                </div>
                <div className='nav-item'>
                    <Link to="/guidmain/guideprofile" className='nav-link text-light fs-5 mx-5'>
                        Profile
                    </Link>
                </div>
                <div className='nav-item'>
                    <Link to="/" className='nav-link text-light fs-5 mx-5' onClick={handleLogout}>Log-Out</Link>
                </div>
            </div>
            <Outlet />
        </>
    )
}
