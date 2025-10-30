import React, { useEffect, useState } from 'react'
import "../Home.css"
import axios from 'axios';
import cur1 from "../images/bidar.jpg";
import cur2 from "../images/chikmagaluru.jpg";
import cur3 from "../images/hassan.jpg";
import cur4 from "../images/chitradurga.jpg";
import Carousel from 'react-bootstrap/Carousel';
import { useNavigate } from 'react-router-dom';
export default function LoginMain() {
  const [pakages, setpakages] = useState([])
  const [filtpackages, setfiltpackages] = useState(pakages)
  const [search, setsearch] = useState('');
  const navigate = useNavigate();
  const dosearch = () => {
    const fpack = pakages.filter((item) => {
      return item.name.toLowerCase().includes(search.toLowerCase());
    });
    setfiltpackages(fpack);
  };
  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get("http://localhost:8087/getdistrict");  
        setpakages(response.data);
        setfiltpackages(response.data);
      } catch (error) {
        console.error('Error fetching tours:', error);
      }
    }
    fetchData();
  }, []);
  const handlesearch = (e) => {
    const searchTerm = e.target.value;
    setsearch(searchTerm);
    if (searchTerm === '') {
      setfiltpackages(pakages);
    } else {
      dosearch();
    }
  };

  return (<>
    <div>
      <Carousel className='curousel'>
      <Carousel.Item>
          <img src={cur4} alt='cur' className='cur' />
        </Carousel.Item>
        <Carousel.Item>
          <img src={cur2} alt='cur' className='cur' />
        </Carousel.Item>
        <Carousel.Item>
          <img src={cur1} alt='cur' className='cur' />
        </Carousel.Item>
        <Carousel.Item>
          <img src={cur3} alt='cur' className='cur' />
        </Carousel.Item>
      </Carousel>
    </div>
    <div className='search-contain'>
      <div className='quotes'>
        <h1>Select Your Packages</h1>
        <p>Don't let your dreams be dreams</p>
      </div>
      <div className='searchbar'>
        <form className="d-flex w-75 mx-auto" role="search" onSubmit={handlesearch}>
          <input className="form-control m-5" type="search" placeholder="Search Pakages" aria-label="Search" value={search} onChange={(e) => { handlesearch(e) }} />
        </form>
      </div>
    </div>
    <div className='displat'>
        {
          filtpackages.map((item, index) => {
            return (
              <>
                <div className="polaroid border" onClick={()=>{navigate("/userLogin")}}>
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