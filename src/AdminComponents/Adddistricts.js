import axios from 'axios';
import React, { useState } from 'react'
import { toast } from 'react-toastify';

export default function Adddistricts() {
  const [name, setname] = useState('')
  const [image, setimage] = useState('')
  const handelimage = (e) => {
    let file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
        setimage(reader.result);
    }
  };

  const postdistricts = async (e) => {
    e.preventDefault();
    if (name === ''|| image === '') {
        toast.error("Fill all Details");
    }else{
        const obj = { name,image };
        try {
            const res = await axios.post("http://localhost:8087/postdistrict", obj);
            if (res.status === 200) {
                toast.success("district posted successfully");
                window.location.reload();
            }
        } catch (error) {
            console.log(error.message);
        }
    }
}

  return (
    <>
      <div className='card w-25 m-5 mx-auto p-4'>
        <h3 className='text-center'>Add District</h3>
        <input className='form-control mb-2 mx-auto' placeholder='Name'  value={name} onChange={(e)=>{setname(e.target.value)}}/>
        <input type='file' className='form-control mb-2 mx-auto' placeholder='Media' onChange={(e)=>{handelimage(e)}}/>
        <button className='btn btn-primary' onClick={postdistricts}>Add</button>
      </div>
    </>
  )
}
