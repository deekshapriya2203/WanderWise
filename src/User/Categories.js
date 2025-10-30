import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
// import tourplann from "../images/tourplann.jpg";
import packagetour from "../images/packagetour.jpg"
import "../Home.css"
export default function Categories(props) {
    const [categories, setCategories] = useState([]);
    const [turnit, setTurnit] = useState(false);
    const [tyre,settyre] = useState('');
    useEffect(() => {
        async function fetchData() {
            try {
                const categoryResponse = await axios.get("http://localhost:8087/getcategories");
                setCategories(categoryResponse.data);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        }
        fetchData();
    }, []);

    return (
        <>
            {turnit ? (
                <Category setcategory={props.setcategory} categories={categories} tyre={tyre}  />
            ) : (
                <Shifts setTurnit={setTurnit} settyre={settyre}/>
            )}
        </>
    );
}

const Category = (props) => {
    const navigate = useNavigate();

    return (
        <>
            <div className='categories'>
                {props.categories.map((item, index) => (
                    <div key={index} className='card cat' onClick={() => {
                        props.setcategory(item);
                        if(props.tyre === 'package'){
                            navigate("/userMain/viewcategory");
                        }else if(props.tyre === 'planner'){
                            navigate("/userMain/planner");
                        }
                        
                    }}>
                        <div className='polaroid'>
                            <div className='cat-div'>
                                <img src={item.image} alt="5 Terre" className='catimg' />
                            </div>
                            <div className="catcontainer">
                                <p className='fw-bold'>{item.name}</p>
                            </div>
                        </div>
                        <div className='pala'>
                            <p className='text-secondary'>{item.name}</p>
                            <p className='fw-bold'>{item.attraction}</p>
                            <hr className='hr-pala' />
                            <p className='distrack'>{item.discription}</p>
                            <p className='attrack'>More!</p>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
};

const Shifts = (props) => {
    return (
        <>
        <div className='shift d-flex gap-50 align-items-center justify-content-center'>
            {/* <div className="shift-con   m-3" onClick={() => {props.settyre('planner');props.setTurnit(true)}}>
                <img src={tourplann} alt="Avatar" className="shift-image" />
                <div className="shift-overlay">
                    <div className="shift-text">Tour Planner</div>
                </div>
            </div> */}
            <div className="shift-con   m-3" onClick={() => {props.settyre('package');props.setTurnit(true)}}>
                <img src={packagetour} alt="Avatar" className="shift-image" />
                <div className="shift-overlay">
                    <div className="shift-text">Tour Packages</div>
                </div>
            </div>
            </div>
        </>
    );
};
