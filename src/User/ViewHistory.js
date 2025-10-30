/*import axios from 'axios';
import React, { useEffect, useState } from 'react';

export default function ViewHistory() {
  const [tours, setTours] = useState([]);
  const userId = "sharath@gmail.com";
  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get("http://localhost:8087/getBookings");
        const res = response.data;
        console.log(res);
        const filteredTours = res.filter((item) => item.userEmail === userId && (item.status === "confirm" || item.status === "canceled"));
        console.log(filteredTours);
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
      <td>{item.packageName}</td>
      <td>{item.fromLocation}</td>
      <td>{item.status === "confirm" ? ("Completed"):("Canceled")}</td>
    </tr>
  );
})}
          </tbody>
        </table>
      </div>
    </>
  );
}*/
import axios from 'axios';
import React, { useEffect, useState } from 'react';

export default function ViewHistory() {
  const [tours, setTours] = useState([]);
  const userId = "sharath@gmail.com";

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get("http://localhost:8087/getBookings");
        const res = response.data;
        const filteredTours = res.filter((item) => item.userEmail === userId && (item.status === "confirm" || item.status === "canceled"));
        setTours(filteredTours);
      } catch (error) {
        console.error('Error fetching tours:', error);
      }
    }
    fetchData();
  }, [userId]); // Fetch data when userId changes

  return (
    <div className='p-5'>
      <table id='users'>
        <thead>
          <tr>
            <th>Sl.no</th>
            <th>Booking ID</th>
            <th>Package Name</th>
            <th>From Location</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {tours.map((item, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{item.id}</td>
              <td>{item.packageName}</td>
              <td>{item.fromLocation}</td>
              <td>{item.status === "confirm" ? "Completed" : "Canceled"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}