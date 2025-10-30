import React, { useState } from 'react';
import axios from 'axios';

function AddTourGuide() {
  const [name, setName] = useState('');
  const [images, setimage] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [getdatas] = useState([]);
  const [Error, setError] = useState('');
  const [feeperday, setfeeperday] = useState('');
  const [password, setpassword] = useState('');
  const [editingIndex, setEditingIndex] = useState(null);
  const [status] = useState("confirm");

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const respons = await axios.post("http://localhost:8087/postguide", {
        name: name,
        email: email,
        mobileNo: phone,
        city: location,
        profile: images,
        feePerDay:feeperday,
        password:password,
        status:status
      });
      if (respons.status === 200) {
        alert("Guide Updated Successful");
      } else {
        setError("Your Entered Credentials are invalid!");
      }
      setName('');
      setEmail('');
      setPhone('');
      setLocation('');
      setfeeperday('');
      setpassword('');
    } catch (error) {
      console.error('Error sending data:', error);
    }
  };

  const handelimage = (e) => {
    let file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setimage(reader.result);
    }
  };

  const handleUpdate = async () => {
    try {

      const guideToUpdate = getdatas[editingIndex];
      if (!guideToUpdate || !guideToUpdate.guidId) {
        console.error('Guide data or ID is invalid.');
        return;
      }

      const idToUpdate = guideToUpdate.guidId;


      const response = await axios.put(`http://localhost:8087/putguid/${idToUpdate}`, {
        guidename: name,
        guideemail: email,
        guidephone: phone,
        guideaddres: location,
        images: images
      });

      console.log(response.data);
      alert("Guide Updated Successfully");
      setEditingIndex(null);
      window.location.reload()
    } catch (error) {
      console.error('Error updating guide:', error);
      setError("Error updating guide. Please try again later.");
    }
  };


  const handeledelet = async (guidId) => {
    if (window.confirm("Are you sure you want to delete this guide?")) {
      try {
        const response = await axios.delete(`http://localhost:8087/deletguide/${guidId}`);
        if (response.status === 200) {
          alert("Guide deleted successfully");
          window.location.reload();
        } else {
          alert("Failed to delete guide");
        }
      } catch (error) {
        console.error("Error deleting guide:", error);
        alert("Error deleting guide. Please try again later.");
      }
    }
  };

  const handelCaancel = () => {
    setEditingIndex(null);
    setName("");
    setEmail("");
    setPhone("");
    setLocation("");
  }
  return (
    <div className="container mt-5 w-75 ">
      <form onSubmit={handleSubmit} className='card p-4 w-75 mx-auto'>
        <h2 className='text-center text-primary'>Add Tour Guide</h2>
        <div className='mx-auto w-75 p-4'>
          <label>Name</label>
          <input
            type="text"
            className='form-control mt-2'
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email address</label>
          <input
            type="email"
            className='form-control mt-2'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Phone</label>
          <input
            type="tel"
            value={phone}
            className='form-control mt-2'
            onChange={(e) => setPhone(e.target.value)}
            required
          />

          <label>Location</label>
          <input
            type="text"
            className='form-control mt-2'
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />
          <label>Fee Per Day</label>
          <input
            type="text"
            className='form-control mt-2'
            value={feeperday}
            onChange={(e) => setfeeperday(e.target.value)}
            required
          />
          <label>Password</label>
          <input
            type="password"
            className='form-control mt-2'
            value={password}
            onChange={(e) => setpassword(e.target.value)}
            required
          />

          <label>Image</label>
          <input
            type='file'
            className='form-control mt-3'
            onChange={handelimage}
          />

        </div>
        <div className='text-center '>
          {editingIndex !== null ? (
            <>
              <button type="button" className='mt-3 btn btn-primary w-25' onClick={handleUpdate}>Update</button>
              <button className='mt-3 btn btn-secondary mx-5 w-25' onClick={handelCaancel} >Cancel</button>
            </>
          ) : (
            <button type="submit" className='mt-3 btn btn-primary  w-25'>Submit</button>
          )}
          <p className='text-danger'>{Error}</p>
        </div>
      </form>
      <div>
        <div className="container mt-5">
          <div className="row">
            {getdatas.map((item, index) => (
              <div className="col-md-4 mb-4" key={index}>
                <div className="card shadow">
                  <div className="card-body">
                    <div className='text-center'>
                      <img src={item.images} alt='guideimg' className='w-75  '></img></div>
                    <p className="card-text"><strong>Name:</strong> {item.guidename}</p>
                    <p className="card-text"><strong>E-Mail:</strong> {item.guideemail}</p>
                    <p className="card-text"><strong>Location:</strong> {item.guideaddres}</p>
                    <p className="card-text"><strong>Phone:</strong> {item.guidephone}</p>
                    <div className='text-center '>
                      <button onClick={() => handeledelet(item.guidId)} className='btn btn-danger mx-4'>Delete</button>
                      <button className='btn btn-primary mx-4'>Edit</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddTourGuide;
