import axios from 'axios';
import React, { useEffect, useState } from 'react'
import "./Planner.css"
export default function Planner(props) {
  const [categories, setCategories] = useState([]);
  useEffect(()=>{
    async function fetchData() {
      try {
        const res = await axios.get('http://localhost:8087/getspots');
        const rest = res.data.filter(item => item.type === props.category.name && item.district === props.sdist.name)
        setCategories(rest);
      } catch (err) {
        console.log(err);
      }
    }
    fetchData();

  })
  return (
    <div>
        <div>
            <img src={props.category ? props.category.image : ""} alt='imagesss' className='vc-img'/>
            <div className='vc-attrac'>
            <p className='fw-bold fs-1 text-light'>{props.category ? props.category.attraction : ""}</p>
            </div>
            <h1 className='text-center vc-maintext'>{props.category.name}</h1>
            {categories.map((item,index)=>{
              return(<div key={index} className='card pann '>
                <h4 className='card-header text-center text-primary'>{item.name}</h4>
                <img src={item.image} className='card-img-top' alt={"med"}/>
                <p className='text-center fw-bold fs-5 m-4'>{item.type}</p>
                <button className='btn btn-primary mx-3'>Add to plan</button>
                </div>)
            })}
        </div>
    </div>
  )
}
