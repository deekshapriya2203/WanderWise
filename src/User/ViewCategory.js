import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaStar } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import "./Viewcategory.css";

export default function ViewCategory(props) {
  const [packagess, setPackages] = useState([]);

  useEffect(() => {
    const getPacks = async () => {
      try {
        const res = await axios.get(`http://localhost:8087/getbytype/${props.category.name}`);
        const rest = res.data.filter(item => item.location === props.sdist.name);
        setPackages(rest);
      } catch (error) {
        console.log(error);
      }
    };

    if (props.category) {
      getPacks();
    }
  }, [props.category, props.sdist]);

  return (
    <div>
      {props.category ? (
        <div>
          <div>
            <img src={props.category.image} alt='imagesss' className='vc-img' />
            <div className='vc-attrac'>
              <p className='fw-bold fs-1 text-light'>{props.category.attraction}</p>
            </div>
          </div>
          <h1 className='text-center vc-maintext'>{props.category.name}</h1>
          <div className='package'>
            {packagess.length > 0 ? (
              packagess.map((item, index) => (
                <Packages key={index} item={item} setmainbooking={props.setmainbooking} mainbooking={props.mainbooking} />
              ))
              
            ) : (
              <h3 className="text-center text-danger mx-5">Packages Not Found</h3>
            )}
          </div>
        </div>
      ) : (
        <h1>Loading...</h1>
      )}
    </div>
  );
}

const Packages = (props) => {
  const [rating, setrating] = useState(0)
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`http://localhost:8087/getrating/${props.item.id}`);
        setrating(response.data);
      } catch (error) {
        console.error('Error fetching rating:', error);
      }
    };
    fetchData();
  }, []);
  const navigate=useNavigate();
  return (
    <div className='card m-3 p-2' key={props.index}>
      <div className='containers'>
        <div className='text-center mb-3 col'>
          <img src={props.item.placeImage} alt='PlaceImage' className='  tour-img' />
        </div>
        <div>
          <h5 className="card-title">{props.item.name}</h5>
          <p>{props.item.type}</p>
          <p><b>₹</b>{props.item.price}</p>
          <p>
          {[...Array(5)].map((_, index) => {
        const currentRating = index + 1; // Ratings start from 1
        return (
          <label key={index}>
            <input
              type='radio'
              className='input'
              value={currentRating}
              checked={currentRating === rating} 
              disabled
            />
            <FaStar
              className="star"
              size={20}
              color={currentRating <= rating ? "#ffc109" : "#e4e5e9"}
            />
          </label>
        );
      })}
          </p>
          <button className='btn btn-dark w-100 mx-auto' onClick={(e) => {
            e.preventDefault();
            props.setmainbooking(props.item);
           navigate("/userMain/packagebooking");
          }}>Book Tour</button>
        </div>
      </div>
    </div>
  )
}