import React, { useEffect, useState } from 'react'
import "./AllCss/Usermanage.css";
import axios from 'axios';


export default function GuideManage() {
  const [Users, setUsers] = useState ('');

  const handleblock = async (event,item) => {
    event.preventDefault();
    try {
      const respons = await axios.put("http://localhost:8087/putguide", {
        name:  item.name,
        email:  item.email,
        mobileNo:  item.mobileNo,
        city:  item.city,
        profile:  item.profile,
        feePerDay: item.feePerDay,
        password: item.password,
        status: "pending"
      });
      if (respons.status === 200) {
        alert("Guide guide Blocked");
        window.location.reload();

      } else {
        alert("Your Entered Credentials are invalid!");
      }
    } catch (error) {
      console.error('Error sending data:', error);
    }
  };

  
  const handleunblock = async (event,item) => {
    event.preventDefault();
    try {
      const respons = await axios.put("http://localhost:8087/putguide", {
        name:  item.name,
        email:  item.email,
        mobileNo:  item.mobileNo,
        city:  item.city,
        profile:  item.profile,
        feePerDay: item.feePerDay,
        password: item.password,
        status: "confirm"
      });
      if (respons.status === 200) {
        alert("Guide guide Blocked");
        window.location.reload();
      } else {
        alert("Your Entered Credentials are invalid!");
      }
    } catch (error) {
      console.error('Error sending data:', error);
    }
  };

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get("http://localhost:8087/getguide");
        setUsers(response.data);
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    }
    fetchData();
  }, []);


  return (
    <div>
      <div>
        <h2 className='text-center text-primary m-4'>Registered Guides</h2>
      </div >


      <table className='table table-bordered border-black w-75 mx-auto '>
        <thead className='table-dark text-center  border-light '>
          <tr>
            <th>Name </th>
            <th>E-Mail </th>
            <th>Phone </th>
            <th>Location </th>
            <th>Fee Per Day</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody className='text-center '>
          {Array.isArray(Users) &&
          Users.map((item) => (
                <tr key={item.name}>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>{item.mobileNo}</td>
                  <td>{item.city}</td>
                  <td>{item.feePerDay}</td>
                  <td>{item.status}</td>
                  <td>
                    <center>
                      <button className='btn btn-dark' onClick={(e)=>{handleblock(e,item)}}>Block</button>
                      <button
                        className="btn btn-dark mx-3"
                        onClick={(e)=>{handleunblock(e,item)}}
                      >Delete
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
