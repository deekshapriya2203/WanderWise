import React, { useContext, useState } from 'react'
import { Usercontext } from '../Usercontext';

export default function UProfile() {
  const { user } = useContext(Usercontext);
  const [name, setname] = useState(user.name)
  const [email, setemail] = useState(user.email)
  const [password, setpassword] = useState(user.password)
  const [mobileNo, setmobileNo] = useState(user.mobileNo)
  const [status, setstatus] = useState(user.status)
  const [address, setaddress] = useState(user.address)
  const [profileImage, setprofileImage] = useState(user.profileImage)
  const handleImage = (e) => {
    let file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setprofileImage(reader.result);
    }
  };
  const handleupdate = (e) =>  {
    e.preventDefault();
    try {
      fetch("http://localhost:8087/putcustomer", {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: name,
          email: email,
          password: password,
          mobileNo: mobileNo,
          status: status,
          address: address,
          profileImage: profileImage
        })
      })
     .then(res => res.json())
     .then(data => {
          alert("Updated")
        })
    } catch (error) {
      alert('Error sending data:', Error);
    }
  }
  return (
    <div className='card w-25 mx-auto p-3 m-5'>
        <img src={profileImage} className='prof-img m-3' alt='profile Imag e not found'/>
        <input type='file' name='Profile Image' className='form-control mb-3 mx-auto' onChange={(e)=>{handleImage(e)}}/>
        <input value={name} onChange={(e)=>{setname(e.target.value)}} placeholder={name} className='form-control mb-3'/>
        <input value={email} onChange={(e)=>{setemail(e.target.value)}} placeholder={email} className='form-control mb-3'/>
        <input value={mobileNo} onChange={(e)=>{setmobileNo(e.target.value)}} placeholder={mobileNo} className='form-control mb-3'/>
        <input value={status} onChange={(e)=>{setstatus(e.target.value)}} placeholder={status} className='form-control mb-3'/>
        <input value={address} onChange={(e)=>{setaddress(e.target.value)}} placeholder={address} className='form-control mb-3'/>
        <input type='password' value={password} onChange={(e)=>{setpassword(e.target.value)}} placeholder={password} className='form-control mb-3'/>
        <button className='btn btn-primary' onClick={(e)=>{handleupdate(e)}}>Update Profile</button>
    </div>
  )
}
