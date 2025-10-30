import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Bookings.css';
import { useNavigate } from 'react-router-dom';
export default function Bookings(props) {
    const navigate = useNavigate();
    const [tours, setTours] = useState([]);
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [cabName, setCabName] = useState('');
    const [guideName, setGuideName] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [showNotification, setShowNotification] = useState(false); 
    const [setError] = useState('')
    const [cabs,setcabs] = useState([])
    const [guide,setguide] = useState([])
    useEffect(() => {
        async function fetchData() {
            try {
                const response = await axios.get("http://localhost:8087/getBookings");
                const cabres = await axios.get("http://localhost:8087/getcabs")
                const guideres = await axios.get("http://localhost:8087/getguide") 
                const res = response.data;
                setcabs(cabres.data);
                setguide(guideres.data); 
                const filt = res.filter((item) => item.status !== "confirm");
                setTours(filt);
            } catch (error) {
                console.error('Error fetching tours:', error);
            }
        }
        fetchData();
    }, []);

    const handleApproved = (booking) => {
        setSelectedBooking(booking);
        handle();
    }

    const handle = ()=>{
        setShowModal(true);
    }

    const handleSubmit = async () => {
        try {
            const response = await axios.put(`http://localhost:8087/putbookings`, {
                id:selectedBooking.id,
                userEmail:selectedBooking.userEmail,
                packageId: selectedBooking.packageId,
                packageName: selectedBooking.packageName,
                place:selectedBooking.place,
                time:selectedBooking.time,
                cabType:selectedBooking.cabType,
                residenseType:selectedBooking.residenseType,
                date:selectedBooking.date,
                status:"pending 0",
                cabName: cabName,
                guideName: guideName,
                fromLocation:selectedBooking.fromLocation,
                price:selectedBooking.price,
                noOfSeats:selectedBooking.noOfSeats,
                crType:selectedBooking.crType       
            });

            if (response.status === 200) {
                console.log(response.data);
                alert("Tour Updated Successfully");
                window.location.reload()
            } else {
                throw new Error('Failed to update tour');
            }
        } catch (error) {
            console.error('Error updating tour:', error);
            setError("Error updating tour. Please try again later.");
        }
    }

    const handlecon = async () => {
        try {
            const response = await axios.put(`http://localhost:8087/putbookings`, {
                id:selectedBooking.id,
                userEmail:selectedBooking.userEmail,
                packageId: selectedBooking.packageId,
                packageName: selectedBooking.packageName,
                place:selectedBooking.place,
                time:selectedBooking.time,
                date:selectedBooking.date,
                status:"confirm",
                cabName: cabName,
                guideName: guideName,
                fromLocation:selectedBooking.fromLocation,
                price:selectedBooking.price,
                cabType:selectedBooking.cabType,
                residenseType:selectedBooking.residenseType,
                noOfSeats:selectedBooking.noOfSeats,
                crType:selectedBooking.crType       
            });

            if (response.status === 200) {
                console.log(response.data);
                alert("Tour Updated Successfully");
                window.location.reload()
            } else {
                throw new Error('Failed to update tour');
            }
        } catch (error) {
            console.error('Error updating tour:', error);
            setError("Error updating tour. Please try again later.");
        }
    }

    const handleReject = async () => {
        try {
            const response = await axios.put(`http://localhost:8087/putbookings`, {
                id:selectedBooking.id,
                userEmail:selectedBooking.userEmail,
                packageId: selectedBooking.packageId,
                packageName: selectedBooking.packageName,
                place:selectedBooking.place,
                time:selectedBooking.time,
                date:selectedBooking.date,
                status:"Rejected",
                cabName: cabName,
                guideName: guideName,
                price:selectedBooking.price,
                noOfSeats:selectedBooking.noOfSeats,
                cabType:selectedBooking.cabType,
                residenseType:selectedBooking.residenseType,
                fromLocation:selectedBooking.fromLocation
            });

            if (response.status === 200) {
                console.log(response.data);
                alert("Tour Updated Successfully");
                window.location.reload()
            } else {
                throw new Error('Failed to update tour');
            }
        } catch (error) {
            console.error('Error updating tour:', error);
            setError("Error updating tour. Please try again later.");
        }
    }

    return (
        <div>
            {showModal && (
                <div className="card books p-3">
                    <div className="content">
                        <span className="close" onClick={() => setShowModal(false)}>&times;</span>
                        <h4>Enter Cab and Guide Details</h4>
                        <p><b>User Email: </b>{selectedBooking && selectedBooking.userEmail}</p>
                        <select value={cabName} className='form-select' onChange={(e) => setCabName(e.target.value)}>
                           <option value='' disabled>Select the Cab Driver</option>
                            {cabs.map((item,index)=>{return(<option key={index} value={item.name}>{item.name}</option>)})}</select>
                        <select type="select" value={guideName} className='form-select my-2' onChange={(e) => setGuideName(e.target.value)}>
                        <option value='' disabled>Select the Guide</option>
                            {guide.map((item,index)=>{return(<option key={index}>{item.name}</option>)})}</select>
                        <br/><button className='btn  btn-success m-2' onClick={handleSubmit}>Submit</button>
                    </div>
                </div>
            )}
            <h2 className='text-center m-4 text-primary'>Booking from Users</h2>
            <div className='d-flex flex-wrap'>
                {tours.map((item, index) => (
                    <div className='card w-25 p-2 mx-5 mt-3' key={index}>
                        <div>
                            <p className='text-center text-primary mt-2 border'>{item.packageName}</p>
                            <p><strong>User E-mail :</strong>{item.userEmail}</p>
                            <p><strong>User Address :</strong>{item.place}</p>
                            <p><strong>Booking Date :</strong>{item.date}</p>
                            <p><strong>package Name :</strong>{item.packageName}</p>
                            <p><strong>No of seats :</strong>{item.noOfSeats}</p>
                            <p><strong>Cab Type :</strong>{item.cabType}</p>
                            <p><strong>Guide Type :</strong>{item.residenseType}</p>
                            <p><strong>Price :</strong>{item.price}</p>
                        </div>
                        {item.status === "pending" ? (<div className='row text-center'>
                            <div className='d-flex'>
                                <button className='btn btn-danger w-50 m-3' onClick={() => {setSelectedBooking(item);handleReject();}}>Reject</button>
                                <button className='btn btn-success w-50 m-3' onClick={() => handleApproved(item)}>Approve</button>
                            </div>
                        </div>) : (
                            <div className='d-flex'>
                                <button onClick={()=>{props.setsbook(item);navigate("/adminmain/booking")}} className='btn btn-warning w-50 m-3'>View More</button>
                                <button onClick={()=>{setSelectedBooking(item);handlecon();}} className='btn btn-success w-50 m-3'>Completed</button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
            
            {showNotification && (
                <div className="notification">
                    <span className="close-notification" onClick={() => setShowNotification(false)}>&times;</span>
                    <p>Booking Approved Successfully!</p>
                </div>
            )}
        </div>
    );
}
