import React from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import "../CabCompnents/cabMain.css";
export default function CabMain() {
  const navigate = useNavigate();
  const handleLogout = (e) =>{
    e.preventDefault();
    if(window.confirm("Are You Sure You Want To Logout")){
      navigate("/")
    }
  }
  return (
    <div className="navmine">
      <nav className="nav nav-tabs  justify-align-content-between ">
        <h1 className="tms text-light">Tour Management Sytem</h1><br/>
        <Link to="/cablogin"></Link>
        <li className="nav-item  ">
          <Link
            to="/cabMain/"
            className="nav-link fs-5 text-white text-decoration-none hover  cab-nav"
          >
            Confirm Ride
          </Link>
        </li>
        <li className="nav-item">
          <Link
            to="/cabMain/raidstory"
            className="nav-link fs-5 text-white text-decoration-none cab-nav1"
          >
            History
          </Link>
        </li>
        <li className="nav-item">
          <Link
            to="/cabMain/cbprofile"
            className="nav-link fs-5 text-white text-decoration-none cab-nav2"
          >
            Profile
          </Link>
        </li>
        <li className="nav-item">
          <Link
            to="/"
            className="nav-link fs-5 text-white text-decoration-none cab-nav3"
          onClick={handleLogout}>
            Log-Out
          </Link>
        </li>
      </nav>
      <Outlet />
    </div>
  );
}
