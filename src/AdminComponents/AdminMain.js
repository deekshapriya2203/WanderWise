import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import "./AllCss/AdminMain.css"
import { useNavigate } from 'react-router-dom';
export default function AdminMain() {
  var navigate = useNavigate()
  const handleLogout = (e) => {
    e.preventDefault();
    if (window.confirm("Are you sure you want to log out?")) {
      navigate("/")
    }
  };

  return (
    <><div className="navmine shadow">
      <ul className="nav nav-tabs nav- py-2 text-center" id='navbaraline'>
      <li className='oswald-uniquifier text-light links mainlinks'>TOUR MANAGEMENT SYSTEM</li>
        <li className='nav-item'>
          <Link to='/adminMain/bookings' className='nav-link text-light fw-medium'>Bookings</Link></li> 

        <div className="home-nav1">
        <ul className="nav">
          <li className="nav-item dropdown">
            <button className="nav-link text-light btn btn-link dropdown-toggle mx-4 fs-5 border-0" id="navbarDropdown" data-bs-toggle="dropdown" aria-expanded="false">Add Location</button>
            <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdown">
              <li>
                <Link className="dropdown-item" to="/adminMain/">Add Tour</Link>
              </li>
              <li>
                <Link className="dropdown-item" to="/adminMain/adddistrict">Add Districts</Link>
              </li>
              <li>
                <Link className="dropdown-item" to="/adminMain/addcategory">Add Category</Link>
              </li>
            </ul>
          </li>
        </ul>
        </div>
        
          {/* <li className='nav-item'>
          <Link to='/adminMain/addspots' className='nav-link text-light fw-medium'>Add Spots</Link></li>  */}
         <div className="home-nav1">
            <ul className="nav">
              <li className="nav-item dropdown">
                <button className="nav-link text-light btn btn-link dropdown-toggle mx-4 fs-5 " id="navbarDropdown" data-bs-toggle="dropdown" aria-expanded="false">Add Partners</button>
                <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdown">
                  <li>
                    <Link className="dropdown-item" to="/adminMain/addcab">Add Cab</Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/adminMain/addguide">Add Guide</Link>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        <li className='nav-item '>
        <div className="home-nav1">
            <ul className="nav">
              <li className="nav-item dropdown">
                <button className="nav-link text-light btn btn-link dropdown-toggle mx-4 fs-5 border-0" id="navbarDropdown" data-bs-toggle="dropdown" aria-expanded="false">Management</button>
                <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdown">
                  <li>
                    <Link className="dropdown-item" to="/adminMain/usermanage">User Management</Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/adminMain/cabmanage">Cab Management</Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/adminMain/guidemanage">Guide Management</Link>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
          </li>
        <Link
          className="nav-link text-light fw-medium "
          to="/"
          onClick={handleLogout}
        >
          Log-Out
        </Link>
      </ul>

    </div><Outlet /></>
  );
}
