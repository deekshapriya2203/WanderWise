import React, { useState } from 'react';
import admin from "../images/Admin.jpg";
import "./AllCss/Login.css";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function AdLogin() {
  const [Aemail, setAemail] = useState("");
  const [Apassword, setApassword] = useState("");
  const [Error, setError] = useState("");
  const Navigate = useNavigate();
  const handleLogin = async (e) => {
    e.preventDefault(); 

    try {
        if (Aemail === '' || Apassword === '') {
            setError("Fill All Credentials");
        } else {
            const response = await axios.post("http://localhost:8087/Adminlogin", {
                adminemail: Aemail,
                adminpassword: Apassword
            });
            
            if (response.status === 200) { 
                alert("Log-in Successful");
                Navigate("/adminMain");
            } else {
                setError("Your Entered Credentials are invalid!");
            }
        }
    } catch (error) {
        console.error('Error logging in:', error);
        setError("An error occurred. Please try again.");
    }
}
  return (
    <div className='card  top-50  mt-5 container shadow ' id="containers">
      <div className='row w-100 h-100  '>
        <div className='col'>
          <img src={admin} className="adminimg" alt='admin'></img>
        </div>
        <form className=' w-50 p-4 mx-auto col form '>
          <h3 className=' text-center'>Admin Log-in</h3>
          <div className='text-center  w-75 mx-auto'>
            <input
              className='form-control my-5 '
              type='text'
              placeholder='Admin Id'
              value={Aemail}
              onChange={(e) => setAemail(e.target.value)}
              required />
            <input
              type='password'
              placeholder='Password'
              className='form-control'
              value={Apassword}
              onChange={(e) => setApassword(e.target.value)}
              required />
            <button onClick={handleLogin} className='btn btn-primary m-4 w-25'>
              Log-in
            </button>
            <p className='text-danger text-center '>{Error}</p>
          </div>
        </form>
        <div>
        </div>
      </div>
    </div>
  );
}