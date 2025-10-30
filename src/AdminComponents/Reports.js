import axios from 'axios';
import React, { useEffect, useState } from 'react';

export default function Reports() {
  const [tours, setTours] = useState([]);
  const userId = "sharath@gmail.com";
  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get("http://localhost:8087/getBookings");
        const res = response.data;
        const filteredTours = res.filter((item) => item.userEmail === userId && item.status !== "confirm");
        setTours(filteredTours);
      } catch (error) {
        console.error('Error fetching tours:', error);
      }
    }
    fetchData();
  }, []);


  return (
    <>
      <div className='p-5'>
        <table id='users'>
          <thead>
            <tr>
              <th>Sl.no</th>
              <th>Booking ID</th>
              <th>User Email</th>
              <th>Package Name</th>
              <th>From Location</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {tours.map((item, index) => {
              return (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{item.id}</td>
                  <td>{item.userEmail}</td>
                  <td>{item.packageName}</td>
                  <td>{item.place}</td>
                  <td>{item.status}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
