import React, { useEffect, useState } from 'react'
import "./AllCss/Usermanage.css"
import axios from 'axios';


export default function UserManage() {
  const [Users, setUsers] = useState('');
  
  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get("http://localhost:8087/getcustomer");
        setUsers(response.data);
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    }
    fetchData();
  }, []);
  
   
  const handleput = async (item,e) => {
    e.preventDefault();
      try {
        const response = await fetch("http://localhost:8087/putcustomer", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email : item.email,
            name: item.name,
            mobileNo : item.mobileNo,
            address : item.address,
            status : "pending",
            profileImage : item.profileImage,
            password : item.password,
            cpassword : item.cpassword,
          }),
        });
        if (response.ok) {
          alert("blocked");
          window.location.reload();
        } else {
          alert("Failed To Regsiter");
        }
      } catch (error) {
        alert("Catch Error");
        console.log("error");
    }
  };

  
  const handleputi = async (item,e) => {
    e.preventDefault();
      try {
        const response = await fetch("http://localhost:8087/putcustomer", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email : item.email,
            name: item.name,
            mobileNo : item.mobileNo,
            address : item.address,
            status : "confirm",
            profileImage : item.profileImage,
            password : item.password,
            cpassword : item.cpassword,
          }),
        });
        if (response.ok) {
          alert("Unblocked");
          window.location.reload();
        } else {
          alert("Failed To Regsiter");
        }
      } catch (error) {
        alert("Catch Error");
        console.log("error");
    }
  };
  return (
    <div>
      <div>
        <h2 className='text-center text-primary m-4'>Registered Users</h2>
      </div >
      <table className='table table-bordered border-black w-75 mx-auto '>
        <thead className='table-dark text-center  border-light '>
          <tr>
            <th>Name </th>
            <th>E-Mail </th>
            <th>Phone </th>
            <th>Location </th>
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
                  <td>{item.address}</td>
                  <td>{item.status}</td>
                  <td>
                    <center>
                      <button className='btn btn-dark' onClick={(e)=>{handleput(item,e)}}>Block</button>
                      <button
                        className="btn btn-dark mx-3"
                        onClick={(e)=>{handleputi(item,e)}}
                      >Unblock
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
