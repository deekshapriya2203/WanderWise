import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function AddTour() {
  const [packageName, setPackageName] = useState("");
  const [packagePrice, setPackagePrice] = useState("");
  const [packageLocation, setPackageLocation] = useState("");
  const [packageType, setPackageType] = useState("");
  const [packageFeatures, setPackageFeatures] = useState("");
  const [packageDetails, setPackageDetails] = useState("");
  const [getdatas, setGetDatas] = useState([]);
  const [districts, setdistricts] = useState([]);
  const [replies, setReplies] = useState(false);
  const [images, setImages] = useState("");
  const [error, setError] = useState('');
  const [Dureation, setDureation] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);
  const [ids, setids] = useState();
  const [cats, setcats] = useState([]);
  const [expandedDescriptions, setExpandedDescriptions] = useState({});

  const handeledelet = async (id) => {
    if (window.confirm("Are you sure you want to delete this Tour?")) {
      try {
        const response = await axios.delete(`http://localhost:8087/Removetour/${id}`);
        if (response.status === 200) {
          alert("Tour deleted successfully");
          window.location.reload();
        } else {
          alert("Failed to delete Tour");
        }
      } catch (error) {
        console.error("Error deleting guide:", error);
      }
    }
  };

  const handleView = () => {
    setReplies(prevState => !prevState);
  };

  const handleSubmit = async () => {
    if (packageName === '' || packagePrice === '' || packageLocation === "" || packageType === '' ||
      packageFeatures === '' || packageDetails === '' || images === '') {
      setError("Fill in all fields.");
    } else {
      try {
        const response = await axios.post("http://localhost:8087/postpackage", {
          name: packageName,
          price: packagePrice,
          location: packageLocation,
          type: packageType,
          places: packageFeatures,
          details: packageDetails,
          duration: Dureation,
          placeImage: images
        });
        console.log(response.data);
        alert("Tour Added Successfully");
        setPackageName("");
        setPackagePrice("");
        setPackageLocation("");
        setPackageType("");
        setPackageFeatures("");
        setPackageDetails("");
        setDureation("");
      } catch (error) {
        console.error('Error adding tour:', error);
        setError("Error adding tour. Please try again later.");
      }
    }
  };

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get("http://localhost:8087/getpackage");
        const res = await axios.get("http://localhost:8087/getcats");
        const dist = await axios.get("http://localhost:8087/getdists");
        setdistricts(dist.data);
        setcats(res.data);
        setGetDatas(response.data);
      } catch (error) {
        console.error('Error fetching tours:', error);
      }
    }
    fetchData();
  }, []);

  const handleImage = (e) => {
    let file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setImages(reader.result);
    }
  };

  const handleEditClick = (index) => {
    const technology = getdatas[index];
    setids(technology.id);
    setPackageName(technology.name);
    setPackageType(technology.type);
    setImages(technology.placeImage)
    setPackagePrice(technology.price);
    setPackageFeatures(technology.places);
    setPackageLocation(technology.location)
    setPackageDetails(technology.details);
    setDureation(technology.duration)
    setEditingIndex(index);
  };

  const handleCancelEdit = () => {
    setEditingIndex(null);
    setPackageName("");
    setPackageType("");
    setPackagePrice("");
    setPackageFeatures("");
    setPackageLocation("");
    setPackageDetails("");
    setDureation("");
  };

  const handleUpdate = async () => {
    try {
      if (editingIndex === null) {
        console.error('No tour ID provided for update.');
        return;
      }

      const response = await axios.put(`http://localhost:8087/putpackage`, {
        id: ids,
        name: packageName,
        price: packagePrice,
        location: packageLocation,
        type: packageType,
        places: packageFeatures,
        details: packageDetails,
        duration: Dureation,
        placeImage: images
      });

      if (response.status === 200) {
        console.log(response.data);
        alert("Tour Updated Successfully");
        handleCancelEdit();
        window.location.reload();
      } else {
        throw new Error('Failed to update tour');
      }
    } catch (error) {
      console.error('Error updating tour:', error);
      setError("Error updating tour. Please try again later.");
    }
  };

  const toggleDescription = (index) => {
    setExpandedDescriptions(prevState => ({
      ...prevState,
      [index]: !prevState[index]
    }));
  };

  return (
    <div>
      <div className='card w-75 mt-5 mx-auto shadow '>
        <div>
          <h3 className='text-center text-primary'>Add Tour</h3>
          <div className='p-4 w-75 mx-auto '>
            <label>Package Name</label>
            <input
              className='form-control mt-2'
              value={packageName}
              onChange={(e) => setPackageName(e.target.value)}
              required />
            <label>Package Type</label>
            <select
              className='form-select mt-3'
              value={packageType}
              onChange={(e) => setPackageType(e.target.value)}
              required
            ><option value="" disabled>Select the Type</option>
              {cats.map((item, index) => {
                return (
                  <option key={index} value={item}>{item}</option>)
              })}
            </select>
            <label>Package Location</label>
            <select className='form-select mt-3' value={packageLocation} onChange={(e) => setPackageLocation(e.target.value)}>           <option value="" disabled>Select the District</option>
              {districts.map(item => (<option value={item}>{item}</option>))

              }
            </select>
            <label>Package Price</label>
            <input
              className='form-control mt-3'
              value={packagePrice}
              onChange={(e) => setPackagePrice(e.target.value)}
              required
            />
            <label>Package Places</label>
            <input
              className='form-control mt-3'
              value={packageFeatures}
              onChange={(e) => setPackageFeatures(e.target.value)}
              required
            />
            <label>Package Duration</label>
            <input
              className='form-control mt-3'
              value={Dureation}
              onChange={(e) => setDureation(e.target.value)}
              required
            />
            <label>Package Details</label>
            <textarea
              className='form-control mt-3'
              value={packageDetails}
              onChange={(e) => setPackageDetails(e.target.value)}
              required
            />
            <input
              type='file'
              className='form-control mt-3'
              onChange={handleImage}
            />
            <div className='text-center mt-3 '>
              {editingIndex !== null ? (
                <>
                  <button className='btn btn-primary m-3' onClick={handleUpdate}>Update</button>
                  <button className='btn btn-secondary m-3' onClick={handleCancelEdit}>Cancel</button>
                </>
              ) : (
                <button className='btn btn-success w-25' onClick={handleSubmit}>Add Tour</button>
              )}
            </div>
            <p className='text-danger text-center'>{error}</p>

          </div>
        </div>
      </div>
      <div className='text-center m-3 '>
        <button onClick={handleView} className='btn btn-success w-25'>
          {replies ? 'Close Tours' : 'Open Tours'}
        </button>
      </div>

      {replies && (
        <div className="container mt-5">
          <div className="row">
            {getdatas.map((item, index) => (
              <div className="col-md-4 mb-4" key={index}>
                <div className="card shadow">
                  <div className="card-body">
                  <div className='text-center mb-3'>
                       <img src={item.placeImage} alt='plc img' className='w-75 rounded'></img>
                     </div>
                     <h5 className="card-title text-center text-primary border">{item.name}</h5>
                     <p className="card-text"><strong>Type:</strong> {item.type}</p>
                     <p className="card-text"><strong>Price:</strong> {item.price}</p>
                     <p className="card-text"><strong>Location:</strong> {item.location}</p>
                    <p className="card-text"><strong>Features:</strong> {item.places}</p>
                    <p className="card-text"><strong>Duration:</strong> {item.duration}</p>
                    
                    <p className="card-text"><strong>Details:</strong> {expandedDescriptions[index] ? item.details : `${item.details.slice(0, 100)}...`}
                      {!expandedDescriptions[index] && item.details.length > 100 && (
                        <button className="btn btn-link" onClick={() => toggleDescription(index)}>View More</button>
                      )}
                      {expandedDescriptions[index] && (
                        <button className="btn btn-link" onClick={() => toggleDescription(index)}>View Less</button>
                      )}
                    </p>
                  </div>
                  <div className='text-center mb-3 '>
                    <button onClick={() => handeledelet(item.id)} className='btn btn-danger mx-4'>Delete</button>                     <button className='btn btn-primary mx-4' onClick={() => handleEditClick(index)}>Edit</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
