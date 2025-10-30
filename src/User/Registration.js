import React, {  useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import "../AdminComponents/AllCss/Registration.css";
import { toast } from 'react-toastify';
export default function Registration() {
    const navigate = useNavigate();
    const [email, setemail] = useState('')
    const [name, setname] = useState('')
    const [mobileNo, setmobileNo] = useState('')
    const [password, setpassword] = useState('')
    const [cpassword, setcpassword] = useState('')
    const [address, setaddress] = useState('');
    const [status, ] = useState("confirm");
    const [profileImage, setprofileImage] = useState('');
    
    const handleRegister = async () => {
      if (email === "" || name === "" || mobileNo === "" || password === "" || cpassword === "" || address === "" || status === "" || profileImage === "") {
        alert("Fill all Details");
      } else if (password.length < 8) {
        alert("Password must contain 8 characters");
      } else if (mobileNo.length < 10){
        alert("Enter Valid Mobile Number")
      } else if (password !== cpassword){
        alert("Password Must Be Same")
      }else {
        try {
          const response = await fetch("http://localhost:8087/postcustomer", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              email : email,
              name: name,                    
              mobileNo : mobileNo,
              address : address,
              status : status,
              profileImage : profileImage,
              password : password,
              cpassword : cpassword,
            }),
          });
          if (response.ok) {
            toast.success("You have Regsitered Successfully");
            window.location.reload();
          } else {
            alert("Failed To Regsiter");
          }
        } catch (error) {
          toast.error("Catch Error");
          console.log("error");
        }
      }
    };

  return (
    <>
    <div className='card w-50 p-4 mx-auto mt-5 contain'>
    <div className='times' onClick={() => navigate("/")}>&times;</div>
        <form className='login '>
            <p className='text-dark fs-2 fw-bold'>Create Account</p>
            <input placeholder='E-mail'  className='form-control m-3' value={email} onChange={(e)=>{setemail(e.target.value)}}/>
            <input placeholder='Name'  className='form-control m-3' value={name} onChange={(e)=>{setname(e.target.value)}}/>
            <input placeholder='Phone'  className='form-control m-3' value={mobileNo} onChange={(e)=>{setmobileNo(e.target.value)}} />
            <input placeholder='Address' className='form-control m-3' value={address} onChange={(e)=>{setaddress(e.target.value)}}/>
            <input placeholder='Password'  className='form-control m-3' value={password} onChange={(e)=>{setpassword(e.target.value)}}/>
            <input placeholder='Confirm Password'  className='form-control m-2' value={cpassword} onChange={(e)=>{setcpassword(e.target.value)}}/>
            <input type="file" value={profileImage} className='form-control m-3' onChange={(e)=>setprofileImage(e.target.value)}/>
            <button className='btn btn-primary w-75 blocked' onClick={handleRegister}>Create account</button>
            <p className='text-left my-3'>Already have an acount! <Link path="/userLogin">Sign in</Link></p>
        </form>
    </div>
    </>
  )
}
