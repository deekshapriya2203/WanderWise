import React, { useState } from 'react';
import axios from 'axios';

function AddCab() {
  const [name, setName] = useState('');
  const [profile, setprofile] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNo, setmobileNo] = useState('');
  const [city, setcity] = useState('');
  const [vehicleNo, setvehicleNo] = useState('');
  const [vehicleName, setvehileName] = useState('')
  const [seats, setseats] = useState('');
  const [pricePerKm, setpricePerKm] = useState('');
  const [password, setpassword] = useState('');
  const [Error, setError] = useState('');
  const [status, ] = useState("confirm");

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const respons = await axios.post("http://localhost:8087/postcabs", {
        name: name,
        email: email,
        mobileNo: mobileNo,
        city: city,
        profile: profile,
        vehicleNo:vehicleNo,
        vehicleName:vehicleName,
        seats:seats,
        status:status,
        pricePerKm:pricePerKm,
        password:password
      });
      if (respons.status === 200) {
        alert("Cab Updated Successful");
      } else {
        setError("Your Entered Credentials are invalid!");
      }
      setName('');
      setprofile('');
      setEmail('');
      setmobileNo('');
      setcity('');
      setvehicleNo('');
      setvehileName('');
      setpassword('');
      setseats('');
      setpricePerKm('');
    } catch (error) {
      console.error('Error sending data:', Error);
    }
  };

  const handelimage = (e) => {
    let file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
        setprofile(reader.result);
    }
  };
  
  return (
    <div className="container mt-5 w-75 ">
      <form onSubmit={handleSubmit} className='card p-4 w-75 mx-auto'>
        <h2 className='text-center text-primary'>Add Cab</h2>
        <div className='mx-auto w-75 p-4'>
          <label>Name</label>
          <input
            type="text"
            className='form-control mt-2'
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <label>Email address</label>
          <input
            type="email"
            className='form-control mt-2'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <label>Phone</label>
          <input
            type="tel"
            value={mobileNo}
            className='form-control mt-2'
            onChange={(e) => setmobileNo(e.target.value)}
            required
          />
          <label>Location</label>
          <input
            type="text"
            className='form-control mt-2'
            value={city}
            onChange={(e) => setcity(e.target.value)}
            required
          />
          <label>Vehile No</label>
          <input 
            type="text"
            className='form-control mt-2'
            value={vehicleNo}
            onChange={(e) => setvehicleNo(e.target.value)}
            required
            />
            <label>Vehile Name</label>
            <input 
            type="text"
            className='form-control mt-2'
            value={vehicleName}
            onChange={(e) => setvehileName(e.target.value)}
            required
        />
        <label>How Much Seats</label>
        <input 
            type="number"
            className='form-control mt-2'
            value={seats}
            onChange={(e) => setseats(e.target.value)}
            required
        />
          <label>Price Per Kilometer</label>
          <input
            type="text"
            className='form-control mt-2'
            value={pricePerKm}
            onChange={(e) => setpricePerKm(e.target.value)}
            required
          />
          <label>Password</label>
          <input
            type="password"
            className='form-control mt-2'
            value={password}
            onChange={(e) => setpassword(e.target.value)}
            required
          />
          <label>Image</label>
          <input
            type='file'
            className='form-control mt-3'
            onChange={handelimage}
          />
            <center>
            <button className='btn btn-primary mt-3'>Add Cab</button>
            </center>
        </div>
      </form>
    </div>
  );
}

export default AddCab;
