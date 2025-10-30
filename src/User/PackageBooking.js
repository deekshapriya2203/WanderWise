import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react';
import { Usercontext } from '../Usercontext';
import { toast } from 'react-toastify';
import { FaHome,FaTaxi } from "react-icons/fa";
import { MdOutlineFastfood } from "react-icons/md";
import { FaPersonChalkboard } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';
export default function PackageBooking(props) {
    const [cities, setcities] = useState([]);
    const [date, setdate] = useState('');
    const [city, setcity] = useState('');
    const [number, setnumber] = useState('');
    const [totalPrice, setTotalPrice] = useState(0);
    const { user } = useContext(Usercontext);
    const [crType, setcrType] = useState('');
    const [crTypeg, setcrTypeg] = useState('');
    const placeString = props.mainbooking.places;
    const places = placeString.split(',');
    const navigate = useNavigate();
    useEffect(() => {
        async function fetchData() {
            try {
                const citiesResponse = await axios.get("http://localhost:8087/getcity");
                setcities(citiesResponse.data);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        }
        fetchData();
    }, []);

    const handlebooking = async () => {
        if (date === '') {
            toast.warning("select the date");
        } else if (city === '') {
            toast.warning("select the city");
        } else {
            const obj = {
                userEmail: user.email,
                packageId: props.mainbooking.id,
                packageName: props.mainbooking.name,
                place: props.mainbooking.location,
                date,
                status: "pending",
                fromLocation: city,
                noOfSeats: number, 
                cabType:crType,
                residenseType:crTypeg,
                price : totalPrice
            };
            await axios.post("http://localhost:8087/postbookings", obj)
                .then((res) => {
                    alert("Booked Successfully");
                    navigate("/usermain");
                })
                .catch((error) => {
                    toast.error("Error while booking");
                });
        }
    };

    useEffect(() => {
        if (props.mainbooking && number !== '') {
            setTotalPrice(props.mainbooking.price * parseInt(number));
        } else {
            setTotalPrice(0);
        }
    }, [number, props.mainbooking]);
    
    return (
        <div>
            <h3 className='my-3 mx-5'>{props.mainbooking ? props.mainbooking.name : ""}</h3>
            <div className='row'>
                <img src={props.mainbooking ? props.mainbooking.placeImage : ""} className='col w-50 h-75  mx-3' alt='images' />
                <div className='col'>
                    <b>
                        <p className='fs-5'>{props.mainbooking ? props.mainbooking.details : ""}</p>
                    </b>
                    <p className='fs-5'>{props.mainbooking ? props.mainbooking.type : ""}</p>
                    <p className='fs-5'>{props.mainbooking ? props.mainbooking.location : ""}</p>
                {places.map((place, index) => (
                    <p key={index} className='text-decoration-none'>
                        <b>Day {index+1} </b>: {place}
                    </p>
                ))}
                    <p className='fs-5'>{props.mainbooking ? props.mainbooking.duration : ""} days</p>
                    <p className='fs-5'>₹ {props.mainbooking ? props.mainbooking.price : ""} / seat</p>
                    <p className='fs-5'>Total Price: ₹ {totalPrice}</p>
                    <p className='textexclude'>Note: Including &nbsp;&nbsp; <MdOutlineFastfood className='text-success'/> &nbsp;&nbsp;and &nbsp;&nbsp;<FaHome className='text-success'/>&nbsp;&nbsp;, excluding &nbsp;&nbsp;<FaTaxi className='text-danger'/>&nbsp;&nbsp; and &nbsp;&nbsp;<FaPersonChalkboard className="text-danger"/> &nbsp;&nbsp; charges</p>
                    
                    <div className='row'>
                    <div className='col'>
                    <label>Select The Seats</label>
                    <input type='number' className='form-control mb-2 w-50' value={number} onChange={(e) => { setnumber(e.target.value) }} />
                    </div>
                    <select value={crType} onChange={(e)=>{setcrType(e.target.value)}} className='col form-select m-2'>
                        <option value='' disabled>Select the Cab Type</option>
                        <option value='AC'>AC</option>
                        <option value='Non AC'>Non AC</option>
                       
                    </select>
                    <select value={crTypeg} onChange={(e)=>{setcrTypeg(e.target.value)}} className='col form-select m-2'>
                        <option value='' disabled>Select the Room Type</option>
                        <option value='AC'>AC</option>
                        <option value='Non AC'>Non AC</option>
                    </select>
                    </div>
                    <div className='row'>
                        <input type='date' className='mx-2 form-control col' value={date} onChange={(e) => { setdate(e.target.value) }} />
                        <select className='mx-2 form-select col' value={city} onChange={(e) => { setcity(e.target.value) }}>
                            <option value="" disabled>Select your city</option>
                            {cities.map((item, index) => {
                                return (
                                    <option key={index} value={item.city}>{item.city}</option>
                                )
                            })}
                        </select>
                    </div>
                    <button className='btn btn-primary w-75 mx-auto my-3' onClick={handlebooking}>Book now</button>
                </div>
            </div>
        </div>
    );
}
