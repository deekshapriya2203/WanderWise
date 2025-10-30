import React, { useState, useEffect } from 'react'
import { CiEdit } from "react-icons/ci";
import { BsCheck2 } from "react-icons/bs";

import "./cabprofile.css"

import axios from 'axios';
export default function CbProfile() {

  const [images, setimages] = useState('')
  const [email, setemail] = useState('')
  const [data, setdata] = useState([])
  const [phone, setphone] = useState("")
  const [error, seterror] = useState("")
  const [isEditing, setIsEditing] = useState(false);

  const handleImage = (e) => {
    let file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setimages(reader.result);
    }
  };

  const handleEdit = () => {
    setIsEditing(prevState => !prevState);
  };

  const handleSavephone = async (e, item) => {
    e.preventDefault();
    if (phone === "") {
      seterror("Fill your credentials")
    } else {
      try {
        const respons = await axios.put("http://localhost:8087/putcabs", {
          id:item.id,
          email: item.email,
          name: item.name,
          mobileNo: phone,
          city: item.city,
          profile: item.profile,
          pricePerKm: item.pricePerKm,
          password: item.password,
          seats: item.seats,
          vehicleNo: item.vehicleNo,
          status: item.status,
        });
        if (respons.status === 200) {
          alert("Your Phone No UpdatedSuccessfully");
          window.location.reload();
        }
      } catch (error) {
        console.error('Error saving password:', error);
        alert("Failed to save Phone No");
      }
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axios.get('http://localhost:8087/getcabs');
      setdata(response.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  const handleSaveImage = async (e, item) => {
    e.preventDefault();
    if (images === "") {
      seterror("Fill your credentials")
    } else {
      try {
        const respons = await axios.put("http://localhost:8087/putcabs", {
          id: item.id,
          email: item.email,
          name: item.name,
          mobileNo: item.mobileNo,
          city: item.city,
          profile: images,
          pricePerKm: item.pricePerKm,
          password: item.password,
          seats: item.seats,
          vehicleNo: item.vehicleNo,
          status: item.status,
        });
        if (respons.status === 200) {
          alert("Image update Successfully");
          window.location.reload();
        }
      } catch (error) {
        console.error('Error saving image:', error);
        alert("Failed to save image");
      }
    }
  };

  

  return (
    <div>
      {data.map((item) => (
        <div className='card w-25 mt-5 mx-auto shadow p-3'>
          <h1 className='text-center'>Profile</h1>
          <div><div className='text-center '>
            <img src={item.profile} alt='' className='w-75 p-2 rounded-5'></img></div>
            <p><strong>Name :</strong>{item.name}</p>
            <p><strong>E-mail :</strong>{item.email}</p>
            <p><strong>Phone :</strong>{item.mobileNo}</p>
            <p><strong>Address :</strong>{item.city}</p>
            <CiEdit className='fs-3 editpen' onClick={handleEdit} />
            {isEditing && <div>
              <div className='p-3 w-100 '>
                <div className='d-flex'><input
                  type='file'
                  placeholder='Profile image'
                  className='form-control mt-2'
                  onChange={handleImage}
                /><p onClick={(e) => handleSaveImage(e, item)} className='text-Primary BsChek2'>  <BsCheck2 /></p></div>
                <div className='d-flex'><input
                  type='text'
                  placeholder='Phone No'
                  className='form-control mt-2'
                  onChange={(e) => setphone(e.target.value)}
                /><p onClick={(e) => handleSavephone(e, item)} className='text-Primary BsChek2'>  <BsCheck2 /></p></div>
                <p className='text-danger'>{error}</p>
              </div>

            </div>

            }

          </div>
        </div>
      ))}
    </div>
  )
}
