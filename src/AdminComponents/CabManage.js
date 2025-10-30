import React, { useEffect, useState } from 'react'
import "./AllCss/Usermanage.css"
import axios from 'axios';


export default function CabManage() {
  const [Users, setUsers] = useState('');
  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get("http://localhost:8087/getcabs");
        setUsers(response.data);
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    }
    fetchData();
  }, []);

  const handleblock = async (event,cab) => {
    event.preventDefault();
    try {
      const respons = await axios.put("http://localhost:8087/putcabs", {
        name: cab.name,
        email: cab.email,
        mobileNo: cab.mobileNo,
        city: cab.city,
        profile: cab.profile,
        vehicleNo: cab.vehicleNo,
        vehicleName: cab.vehicleName,
        seats: cab.seats,
        status: "pending",
        pricePerKm: cab.pricePerKm,
        password: cab.password
      });
      if (respons.status === 200) {
        alert("Cab blocked");
        window.location.reload();
      } else {
        alert("catch");
      }
    } catch (error) {
      alert('Error sending data:', Error);
    }
  };

  
  const handleunblock = async (event,cab) => {
    event.preventDefault();
    try {
      const respons = await axios.put("http://localhost:8087/putcabs", {
        name: cab.name,
        email: cab.email,
        mobileNo: cab.mobileNo,
        city: cab.city,
        profile: cab.profile,
        vehicleNo: cab.vehicleNo,
        vehicleName: cab.vehicleName,
        seats: cab.seats,
        status: "confirm",
        pricePerKm: cab.pricePerKm,
        password: cab.password
      });
      if (respons.status === 200) {
        alert("Cab Unblocked");
        window.location.reload();
      } else {
        alert("catch");
      }
    } catch (error) {
      alert('Error sending data:', Error);
    }
  };
  return (
    <div>
      <div>
        <h2 className='text-center text-primary m-4'>Registered Cabs</h2>
      </div >


      <table className='table table-bordered border-black w-75 mx-auto '>
        <thead className='table-dark text-center  border-light '>
          <tr>
            <th>Name </th>
            <th>E-Mail </th>
            <th>Phone </th>
            <th>Location </th>
            <th>Vehile Name</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody className='text-center   '>
        {Array.isArray(Users) &&
          Users.map((item) => (
                <tr key={item.name}>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>{item.mobileNo}</td>
                  <td>{item.city}</td>
                  <td>{item.vehicleName}</td>
                  <td>{item.status}</td>
                  <td>
                    <center>
                      <button className='btn btn-dark' onClick={(e)=>{handleblock(e,item)}}>Block</button>
                      <button
                        className="btn btn-dark mx-3"
                        onClick={(e)=>{handleunblock(e,item)}}
                      >unblock
                      </button>
                    </center>
                  </td>
                </tr>
              ))}
        </tbody>
      </table>
    </div>

  )
}

