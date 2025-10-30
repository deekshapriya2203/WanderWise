import axios from 'axios';
import React, { useEffect, useState } from 'react'

export default function Raidstory  () {
  const [approved, setapprove] = useState([]);
  const [approve, setapproved] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get("http://localhost:8087/getBookings");
        const respons = await axios.get("http://localhost:8087/getpackage");
        setapprove(response.data);
        const abcd = respons.data((item) => item.name && item.id && item.duration)
        setapproved(abcd);
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    }
    fetchData();
  }, []);

  console.log(approve)

  return (
    <>
        <table class="table table-bordered  table-hover border-primary mt-5 text-center w-75 mx-auto">
  <thead className='table-dark text-center '>
    <tr>
      <th scope="col">Sl no.</th>
      <th scope="col">Package Date</th>
      <th scope="col">User</th>
    </tr>
  </thead>
  <tbody className=''>
  {approved.map((item, index) => {
  return (
    <tr key={index}>
      <td>{index + 1}</td>
      <td>{item.date}</td>
      <td>{item.userEmail}</td>
    </tr>
  );
})}
  </tbody>
</table>
    </>
  )
}
