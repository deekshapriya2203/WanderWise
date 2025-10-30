import React, { useContext } from 'react'
import axios from 'axios'
import { useState, useEffect } from 'react'
import "./avilabletrip.css"
import { Usercontext } from '../Usercontext'
import { useNavigate } from 'react-router-dom'

export default function AvailableTRips(props) {
  const navigate = useNavigate();
  const [data, setdata] = useState([])
  const { user } = useContext(Usercontext)

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axios.get('http://localhost:8087/getBookings');
      const fr = response.data.filter((item) => item.guideName === user.name && item.status !== "confirm");
      setdata(fr);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handelAccept = async (e, item) => {
    e.preventDefault();
    try {
      const response = await axios.put("http://localhost:8087/putbookings", {
        id: item.id,
        userEmail: item.userEmail,
        time: item.time,
        place: item.place,
        date: item.date,
        packageName: item.packageName,
        packageId: item.packageId,
        cabName: item.cabName,
        guideName: item.guideName,
        cabType:item.cabType,
        residenseType:item.residenseType,
        fromLocation: item.fromLocation,
        status: "process",
        crType:item.crType,
        price: item.price,
        noOfSeats: item.noOfSeats
      });
      if (response.status === 200) {
        alert("You have accepted this trip to guide.");
        window.location.reload();
      }
    } catch (error) {
      console.error('Error accepting trip:', error);
      alert("Failed to accept trip.");
    }
  };

  const handelcancel = async (e, item) => {
    e.preventDefault();
    try {
      const response = await axios.put("http://localhost:8087/putbookings", {
        id: item.id,
        userEmail: item.userEmail,
        time: item.time,
        place: item.place,
        date: item.date,
        cabType:item.cabType,
        residenseType:item.residenseType,
        packageName: item.packageName,
        packageId: item.packageId,
        cabName: "",
        guideName: "",
        fromLocation: item.fromLocation,
        status: "pending",
        crType:item.crType,
        price: item.price,
        noOfSeats: item.noOfSeats
      });
      if (response.status === 200) {
        alert("You have rejected this trip to guide.");
        window.location.reload();
      }
    } catch (error) {
      console.error('Error rejecting trip:', error);
      alert("Failed to reject trip.");
    }
  };

  return (
    <div>
      <div className="container">
        <h2 className='text-primary mt-3 text-center'>Available Trips</h2>
        <div className='d-flex flex-wrap'>
          {data.map((item) => (
            item.status !== "confirm" && (
              <div key={item.id} className='card w-25 p-3 m-3 container1'>
                 <p className='text-center text-primary mt-2 border'><strong>{item.packageName}</strong></p>
              <p><strong>location :</strong>{item.place}</p>
                <p><strong>User Email : </strong>{item.userEmail}</p>
                <p><strong>From Date : </strong>{item.date}</p>
                <p><strong>No of seats :</strong>{item.noOfSeats}</p>
                <p><strong>Cab Type :</strong>{item.cabType}</p>
                <p><strong>Residense Type :</strong>{item.residenseType}</p>
                <p><strong>Price :</strong>{item.price}</p>
                {item.status === "process" ? (
                   <button className='btn btn-primary' onClick={()=>{props.setsbook(item);navigate("/guidmain/booking")}}>View</button>
                ) : (
                  <nav className='d-flex'>
                    <button className='btn btn-primary w-50 m-3' onClick={(e) => handelAccept(e, item)}>Accept</button>
                    <button className='btn btn-danger w-50 m-3' onClick={(e) => handelcancel(e, item)}>Reject</button>
                  </nav>
                )}
              </div>
            )
          ))}
        </div>
      </div>
    </div>
  )
}
