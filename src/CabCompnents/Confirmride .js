import React, { useContext, useEffect, useState } from 'react';
import './Comfirm.css';
import axios from 'axios';
import { Usercontext } from '../Usercontext';
import { useNavigate } from 'react-router-dom';

export default function Confirmride(props) {
  const navigate = useNavigate();
  const [Error, setError] = useState("");
  const [Cab, setCab] = useState([]);
  const { user } = useContext(Usercontext);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get("http://localhost:8087/getBookings");
        const fr = response.data.filter((item) => item.cabName === user.name);
        setCab(fr);
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    }
    fetchData();
  }, [user.name]);

  const handleraid = async (e, item) => {
    e.preventDefault();
    try {
      const respons = await axios.put("http://localhost:8087/putbookings", {
        id: item.id,
        userEmail: item.userEmail,
        time: item.time,
        place: item.place,
        date: item.date,
        packageName: item.packageName,
        packageId: item.packageId,
        cabName: item.cabName,
        guideName: item.guideName,
        cabType: item.cabType,
        residenseType: item.residenseType,
        fromLocation: item.fromLocation,
        status: "pending1",
        crType: item.crType,
        price: item.price,
        noOfSeats: item.noOfSeats
      });
      if (respons.status === 200) {
        alert("You are accepted for this package");
        window.location.reload();
      }
    } catch (error) {
      console.error('Error Confirming the ride:', error);
      setError("Failed to confirm");
    }
  };

  const handlecancel = async (e, item) => {
    e.preventDefault();
    try {
      const respons = await axios.put("http://localhost:8087/putbookings", {
        id: item.id,
        userEmail: item.userEmail,
        time: item.time,
        place: item.place,
        date: item.date,
        packageName: item.packageName,
        packageId: item.packageId,
        cabName: "",
        guideName: "",
        fromLocation: item.fromLocation,
        status: "pending",
        crType: item.crType,
        cabType: item.cabType,
        residenseType: item.residenseType,
        price: item.price,
        noOfSeats: item.noOfSeats
      });
      if (respons.status === 200) {
        alert("You rejected for this package");
        window.location.reload();
      }
    } catch (error) {
      console.error('Error Confirming the ride:', error);
      setError("Failed to confirm");
    }
  };

  return (
    <div>
      <h3 className='text-center p-4 text-primary'>Confirm Ride</h3>
      <div className='Cr-contain'>
        {Cab.map((item, index) => (item.status !== "confirm" &&
          <div className='card carddata' key={index}>
            <div>
              <p className='text-center text-primary mt-2 border'><strong>{item.packageName}</strong></p>
              <p><strong>Location :</strong> {item.place}</p>
              <p><strong>User E-mail :</strong> {item.userEmail}</p>
              <p><strong>User Address :</strong> {item.place}</p>
              <p><strong>Booking Date :</strong> {item.date}</p>
              <p><strong>No of seats :</strong> {item.noOfSeats}</p>
              <p><strong>Cab Type :</strong> {item.cabType}</p>
              <p><strong>Residence Type :</strong> {item.residenseType}</p>
              <p><strong>Price :</strong> {item.price}</p>
              {item.status === "pending 0" ? 
                <div className='d-flex'>
                  <button className='btn btn-primary w-50 m-3' onClick={(e) => handleraid(e, item)}>Confirm</button>
                  <button className='btn btn-danger w-50 m-3' onClick={(e) => handlecancel(e, item)}>Reject</button>
                </div> : 
                (<button className='btn btn-primary mx-auto' onClick={(e) => { props.setsbook(item); navigate("/cabmain/booking") }}>view more</button>)}
            </div>
            <p className='text-danger'>{Error}</p>
          </div>
        ))}
      </div>
    </div>
  );
}


