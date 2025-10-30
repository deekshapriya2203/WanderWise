
import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react';
import { FaStar } from 'react-icons/fa';
import { Usercontext } from '../Usercontext';
import { useNavigate } from 'react-router-dom';

export default function ViewTour(props) {
  const [tours, setTours] = useState([]);
  const { user } = useContext(Usercontext);
  const userId = user.email; // Use user's email from context
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get("http://localhost:8087/getBookings");
        const res = response.data;
        const filteredTours = res.filter((item) => item.userEmail === userId && item.status !== "confirm" && item.status !== "canceled");
        setTours(filteredTours);
      } catch (error) {
        console.error('Error fetching tours:', error);
      }
    }
    fetchData();
  }, [userId]); // Fetch data when userId changes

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
              <th>option</th>
              <th>FeedBack/Ratings</th>
            </tr>
          </thead>
          <tbody>
            {tours.map((item, index) => (
              <Tablerow key={index} index={index} item={item} setsbook={props.setsbook} navigate={navigate} />
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

const Tablerow = ({ index, item, setsbook, navigate }) => {
  const [rating, setRating] = useState(null);
  const [hover, setHover] = useState(null);
  const { user } = useContext(Usercontext);

  const postrate = async () => {
    const obj = { userEmail: user.email, packageId: item.packageId, ratings: rating };
    try {
      await axios.post("http://localhost:8087/postfeedback", obj);
      alert("Rated");
    } catch (error) {
      alert("Error rating");
      console.log(error);
    }
  };

  const handleCancel = async () => {
    try {
      await axios.put("http://localhost:8087/putbookings", { ...item, status: "canceled" });
      alert("You have canceled this trip");
      window.location.reload(); // This should ideally be handled better in a real application
    } catch (error) {
      console.error('Error canceling trip:', error);
      alert("Failed to cancel trip.");
    }
  };

  const getStatusText = () => {
    switch (item.status) {
      case "pending":
        return "Waiting for Approval";
      case "pending 0":
        return "Waiting for Cab";
      case "pending1":
        return "Waiting for Guide";
      case "Rejected":
        return "Rejected";
      case "process":
        return "Tour Has Confirmed";
      default:
        return null;
    }
  };

  return (
    <tr>
      <td>{index + 1}</td>
      <td>{item.id}</td>
      <td>{item.packageName}</td>
      <td>{item.fromLocation}</td>
      <td>{getStatusText()}</td>
      <td>
        <button onClick={() => { setsbook(item); navigate("/userMain/booking"); }} className='btn btn-primary mx-2'>View more</button>
        <button className='btn btn-danger' onClick={handleCancel}>Cancel</button>
      </td>
      <td className='d-flex '>
        {[...Array(5)].map((_, i) => {
          const currentRating = i + 1;
          return (
            <label key={i}>
              <input
                type='radio'
                name='rating'
                className='input'
                value={currentRating}
                onClick={() => setRating(currentRating)}
              />
              <FaStar
                className="star"
                size={20}
                color={currentRating <= (hover || rating) ? "#ffc109" : "e4e5e9"}
                onMouseEnter={() => setHover(currentRating)}
                onMouseLeave={() => setHover(null)}
              />
            </label>
          );
        })}
        <button className='btn btn-warning w-25 mx-5' onClick={postrate}>Rate</button>
      </td>
    </tr>
  );
};