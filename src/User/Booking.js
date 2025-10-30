import axios from 'axios';
import React, { useEffect, useState } from 'react';
import "../Booking.css";

export default function Booking(props) {
    const [pack, setPack] = useState(null);
    const [cab, setCab] = useState(null);
    const [guide, setGuide] = useState(null);
    const [places, setPlaces] = useState([]);

    useEffect(() => {
        fetchData();
    }, [props.sbook.packageId]);

    const fetchData = async () => {
        try {
            const response = await axios.get(`http://localhost:8087/getpackageid/${props.sbook.packageId}`);
            const cabResponse = await axios.get(`http://localhost:8087/getcabsbyname/${props.sbook.cabName}`);
            const guideResponse = await axios.get(`http://localhost:8087/getbynameguide/${props.sbook.guideName}`);
            setPack(response.data);
            setCab(cabResponse.data);
            setGuide(guideResponse.data);

            if (response.data.places) {
                setPlaces(response.data.places.split(','));
            }
        } catch (error) {
            console.log('Error fetching data:', error);
        }
    };

    return (
        <div className=''>
            {pack && (
                <>
                    <h4 className='card-title mx-5 px-5 mt-3 border na-vs'>{pack.name}</h4>
                    <div className='d-flex'>
                        <img src={pack.placeImage} className=' pack-img ' alt='Place' />
                        <div className='col w-50 m-5 card-content'>
                            <b>
                                <h4>{props.sbook.place}</h4>
                                <p className='card-description'>
                                    {pack.details}
                                </p>
                                <p className='card-details text-secondary'>{pack.duration} days</p>
                                <p className='card-details text-secondary'>{pack.places}</p>
                                {places.map((place, index) => (
                                    <p key={index} className='text-decoration-none'>
                                        <b>Day {index + 1} </b>: {place}
                                    </p>
                                ))}
                            </b>
                            <div className='card-section'>
                                <div key="cab" className='card card1 w-50 m-3 p-2'>
                                    {props.sbook.status === "pending1" || props.sbook.status === "process" ? (
                                        <>
                                            <h3 className='text-center'>Cab</h3>
                                            <p><strong>Driver:</strong> {cab.name}</p>
                                            <p><strong>Phone No:</strong> {cab.mobileNo}</p>
                                            <p><strong>Vehicle No:</strong> {cab.vehicleNo}</p>
                                            <p><strong>E-mail:</strong> {cab.email}</p>
                                            <p><strong>Cost/km:</strong> {cab.pricePerKm}</p>
                                        </>
                                    ) : (
                                        <h4>Waiting for cab approval</h4>
                                    )}

                                </div>
                                <div key="guide" className='card card2 w-50 m-3 p-2'>
                                    {props.sbook.status === "process" ? (
                                        <>
                                            <h3 className='text-center'>Guide</h3>
                                            <p><strong>Guide:</strong> {guide.name}</p>
                                            <p><strong>Phone No:</strong> {guide.mobileNo}</p>
                                            <p><strong>City:</strong> {guide.city}</p>
                                            <p><strong>E-mail:</strong> {guide.email}</p>
                                            <p><strong>Fee/day:</strong> {guide.feePerDay}</p>
                                        </>
                                    ) : (
                                        <h4>Waiting for Guide approval</h4>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
