import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';

export default function AddSpots() {
    const [name, setname] = useState('');
    const [type, settype] = useState('');
    const [image, setimage] = useState('');
    const [district,setdistrict] = useState('');
    const [dists,setdists] = useState([]);
    const [cats,setcats] = useState([]);
    const handelimage = (e) => {
        let file = e.target.files[0];
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            setimage(reader.result);
        }
    }

    const handleAddSpots = async () => {
        if (name === '' || type === '' || image === '' || district === '') {
            toast.error("Fill all Details");
        } else {
            try {
                const res = await axios.post("http://localhost:8087/postspots", { name, type, image, district });
                if (res.status === 200) {
                    toast.success("Spots posted successfully");
                   window.location.reload();
                }
            } catch (error) {
                toast.error("error")
            }
        }
    };
    

    useEffect(() => {
        async function fetchData() {
          try {
            const res = await axios.get("http://localhost:8087/getcats");
            const dist = await axios.get("http://localhost:8087/getdists");
            setdists(dist.data);
            setcats(res.data);
          } catch (error) {
            console.error('Error fetching tours:', error);
          }
        }
        fetchData();
      }, []);

  return (
    <div>
        <div className='card m-5 w-50 p-5 mx-auto'>
            <h4 className='text-center'>Add Spots</h4>
            <label className='form-label'>Name</label>
            <input className='form-control' placeholder='Name' value={name} onChange={(e)=>{setname(e.target.value)}}/>
            <label className='form-label'>Type</label>
            <select value={type} onChange={(e)=>{settype(e.target.value)}} className='form-select'>
                <option value='' disabled>Select the type</option>
                {cats.map((item,index) =>{return(<option value={item} key={index}>{item}</option>)})}
            </select>
            <label className='form-label'>Image</label>
            <input type='file' className='form-control mb-2' placeholder='Image' onChange={(e)=>{handelimage(e)}}/>
            <label className='form-label'>district</label>
            <select value={district}  onChange={(e)=>{setdistrict(e.target.value)}} className='form-select mb-3'>
                <option value='' disabled>Select the District</option>
                {dists.map((item,index )=>{return(<option value={item} key={index}>{item}</option>)})}
            </select>
            <button className='btn btn-primary' onClick={handleAddSpots}>Add</button>
        </div>
    </div>
  )
}
