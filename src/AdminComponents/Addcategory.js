import axios from 'axios'
import React, { useState } from 'react'
import { toast } from 'react-toastify'
export default function Addcategory() {
    const [name, setname] = useState('')
    const [attraction, setattraction] = useState('')
    const [discription, setdiscription] = useState('')
    const [image, setimage] = useState('')
    const handelimage = (e) => {
        let file = e.target.files[0];
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            setimage(reader.result);
        }
      };
      const postcategory = async (e) => {
        e.preventDefault();
        if (name === '' || attraction === '' || discription === '' || image === '') {
            toast.error("Fill all Details");
        }else{
            const obj = { name, attraction, discription, image };
            try {
                const res = await axios.post("http://localhost:8087/postcategories", obj);
                if (res.status === 200) {
                    toast.success("category posted successfully");
                    window.location.reload();
                }
            } catch (error) {
                alert(error.message);
            }
        }
    }
    
  return (
    <div className='card m-5 mx-auto w-50 p-2'>
        <h3 className='text-center p-4'>Add Category</h3>
        <input className='form-control mb-2 mx-auto' placeholder='Name' value={name} onChange={(e)=>{setname(e.target.value)}}/>
        <input className='form-control mb-2 mx-auto' placeholder='Main Attraction' value={attraction} onChange={(e)=>{setattraction(e.target.value)}}/>
        <input className='form-control mb-2 mx-auto' placeholder='Discription' value={discription} onChange={(e)=>{setdiscription(e.target.value)}}/> 
        <input type='file' className='form-control mb-2 mx-auto' placeholder='Media' onChange={(e)=>{handelimage(e)}}/>
        <button className='btn btn-primary' onClick={postcategory}>Add</button>
    </div>
  )
}
