import React, { useState, useEffect } from 'react';
import { BsCheck2 } from "react-icons/bs";
import "./Guideprofile.css"
import axios from 'axios';
export default function GuideProfile() {
    const [isEditing, setIsEditing] = useState(false);
    const [password, setpassword] = useState('')
    const [images, setimages] = useState('')
    const [feeee, setfeeee] = useState('')
    const [data, setdata] = useState([])
    const [phone, setphone] = useState("")
    const [error, seterror] = useState("")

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

    const handleSavePassword = async (e, item) => {
        e.preventDefault();
        if (password === "") {
            seterror("Fill your credentials")
        } else {
            try {
                const respons = await axios.put("http://localhost:8087/putguide", {
                    email: item.email,
                    name: item.name,
                    mobileNo: item.mobileNo,
                    city: item.city,
                    profile: item.profile,
                    feePerDay: item.feePerDay,
                    password: password,
                    status: "pending"
                });
                if (respons.status === 200) {
                    alert("Guide password UpdatedSuccessfully");
                    window.location.reload();
                }
            } catch (error) {
                console.error('Error saving password:', error);
                alert("Failed to save password");
            }
        }
    };
    const handleSavephone = async (e, item) => {
        e.preventDefault();
        if (phone === "") {
            seterror("Fill your credentials")
        } else {
            try {
                const respons = await axios.put("http://localhost:8087/putguide", {
                    email: item.email,
                    name: item.name,
                    mobileNo: phone,
                    city: item.city,
                    profile: item.profile,
                    feePerDay: item.feePerDay,
                    password: item.password,
                    status: "pending"
                });
                if (respons.status === 200) {
                    alert("Guide Phone No UpdatedSuccessfully");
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
            const response = await axios.get('http://localhost:8087/getguide');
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
                const respons = await axios.put("http://localhost:8087/putguide", {
                    email: item.email,
                    name: item.name,
                    mobileNo: item.mobileNo,
                    city: item.city,
                    profile: images,
                    feePerDay: item.feePerDay,
                    password: item.password,
                    status: "pending"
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

    const handleSaveFee = async (e, item) => {
        e.preventDefault();
        if (feeee === "") {
            seterror("Fill your credentials")
        } else {
            try {
                const respons = await axios.put("http://localhost:8087/putguide", {
                    email: item.email,
                    name: item.name,
                    mobileNo: item.mobileNo,
                    city: item.city,
                    profile: item.profile,
                    feePerDay: feeee,
                    password: item.password,
                    status: "pending"
                });
                if (respons.status === 200) {
                    alert("Fees Update Successfully");
                    window.location.reload();
                }
            } catch (error) {
                console.error('Error saving fee:', error);
                alert("Failed to save fee per day");
            }
        };
    }
    return (
        <div className='container'>
            <span className='text-center text-primary '><h1 className='mt-4'>Guide Profile</h1></span>
            {data.map((item) => (
                <div className='card p-3 cardwidth mx-auto mt-3 shadow'>
                    <div className='p-2 '>
                        <div className='text-center'>
                            <img src={item.profile} alt='profiless' className='imgeprofile'></img></div>
                        <p><strong>Name :</strong> {item.name}</p>
                        <p><strong>E-Mail :</strong>{item.email}</p>
                        <p><strong>Password :</strong>{item.password}</p>
                        <p><strong>Address :</strong>{item.city}</p>
                        <p><strong>Phone :</strong>{item.mobileNo}</p>
                        <p><strong>Fee per day :</strong>{item.feePerDay}</p>
                        <span className='mx-auto'>
                            <button className='btn btn-primary' onClick={handleEdit}>
                                {isEditing ? 'Close Edit' : 'Edit'}
                            </button>
                        </span>
                    </div>
                    {isEditing &&
                        <div className='p-3 w-100 '>
                            <div className='d-flex'>
                                <input
                                    type='text'
                                    placeholder='Password'
                                    className='form-control mt-2'
                                    onChange={(e) => setpassword(e.target.value)}
                                />
                                <p onClick={(e) => handleSavePassword(e, item)} className='text-Primary BsChek2'> <BsCheck2 /></p></div>

                            <div className='d-flex'><input
                                type='text'
                                placeholder='Fee per day'
                                className='form-control mt-2'
                                onChange={(e) => setfeeee(e.target.value)}
                            />
                                <p onClick={(e) => handleSaveFee(e, item)} className='text-Primary BsChek2'>  <BsCheck2 /></p></div>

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

                    }
                </div>
            ))}
        </div>
    )
}
