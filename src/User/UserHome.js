import React, { useContext, useEffect, useState } from 'react';
import "../Home.css";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Usercontext } from '../Usercontext';
export default function Home(props) {
  const [packages, setPackages] = useState([]);
  const {user} = useContext(Usercontext);
  const [filterPackages, setFilterPackages] = useState([]);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get("http://localhost:8087/getdistrict");
        setPackages(response.data);
        setFilterPackages(response.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    }
    fetchData();
  }, []);

  const doSearch = () => {
    const filteredPackages = packages.filter((item) => {
      return item.name.toLowerCase().includes(search.toLowerCase());
    });
    setFilterPackages(filteredPackages);
  };


  const handleSearch = (e) => {
    const searchTerm = e.target.value;
    setSearch(searchTerm);
    if (searchTerm === '') {
      setFilterPackages(packages);
    } else {
      doSearch();
    }
  };

  return (
    <>
      <div className='new-search'>
      <h1 className='text-center absolute text-light mt-3'>Welcome {user.name}</h1>
        <div className='search-contain'>
        <div className='quotes'>
          <h1>Select Your Packages</h1>
          <p>Don't let your dreams be dreams</p>
        </div>
        <div className='searchbar'>
          <form className="d-flex w-75 mx-auto" role="search" onSubmit={handleSearch}>
            <input className="form-control m-5" type="search" placeholder="Search Districts" aria-label="Search" value={search} onChange={(e) => { handleSearch(e) }} />
          </form>
        </div>
        </div>
      </div>
      <div className='displat'>
        {
          filterPackages.map((item, index) => {
            return (
              <>
                <div key={index} className="polaroid" onClick={()=>{props.setsdist(item);navigate("/userMain/category")}}>
                  <div className='overflow-hidden'>
                  <img src={item.image} alt="5 Terre" className='catimg' />
                  </div>
                  <div class="catcontainer">
                    <div className='card-body'>
                      <h5 className='card-title'>{item.name}</h5>
                    </div>
                  </div>
                </div>
              </>
            )
          })
        }
      </div>
    </>
  )
}