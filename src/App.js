import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import UserMain from './User/UserMain';
import UserHome from './User/UserHome';
import MainHome from './User/MainHome';
import ViewTour from './User/ViewTour';
import ViewHistory from './User/ViewHistory';
import LoginMain from './User/LoginMain';
import Registration from './User/Registration';
import Login from './User/Login';
import AddGuide from './AdminComponents/AddGuide';
import Bookings from './AdminComponents/Bookings';
import AddTour from './AdminComponents/AddTour';
import AdminMain from './AdminComponents/AdminMain';
import Reports from './AdminComponents/Reports';
import UserManage from './AdminComponents/UserManage';
import CabMain from './CabCompnents/CabMain';
import Confirmride from './CabCompnents/Confirmride ';
import CbProfile from './CabCompnents/CbProfile';
import CabManage from './AdminComponents/CabManage';
import GuideManage from './AdminComponents/GuideManage';
import AddCab from './AdminComponents/AddCab';
import Raidstory from './CabCompnents/Raidstory';
import GuideMain from './GuideComponent/GuideMain';
import GuideProfile from './GuideComponent/GuideProfile';
import AvailableTRips from './GuideComponent/AvailableTRips';
import { Usercontext } from './Usercontext';
import { useEffect, useState } from 'react';
import Booking from './User/Booking';
import Addcategory from './AdminComponents/Addcategory';
import ViewCategory from './User/ViewCategory';
import PackageBooking from './User/PackageBooking';
import UProfile from './User/UProfile';
import Adddistricts from './AdminComponents/Adddistricts';
import Categories from './User/Categories';
import Planner from './User/Planner';
import AddSpots from './AdminComponents/AddSpots';

function App() {
  const [sbook, setsbook] = useState(()=>{
    try{
      const item =window.localStorage.getItem('sbook');
      return item ? JSON.parse(item) :{}
    }catch(error){
      console.log(error);
      return {}
    }
  });

  useEffect(() => {
    localStorage.setItem('sbook',JSON.stringify(sbook))
  },[sbook]);

  const [category,setcategory] = useState(()=>{
    try{
      const item =window.localStorage.getItem('category');
      return item ? JSON.parse(item) :{}
    }catch(error){
      console.log(error);
      return {}
    }
  });

  useEffect(() => {
    localStorage.setItem('category',JSON.stringify(category))
  },[category]);

  const [mainbooking, setmainbooking] = useState(()=>{
    try{
      const item =window.localStorage.getItem('mainbooking');
      return item ? JSON.parse(item) :{}
    }catch(error){
      console.log(error);
      return {}
    }
  });

  useEffect(() => {
    localStorage.setItem('mainbooking',JSON.stringify(mainbooking))
  },[mainbooking]);

  const [sdist, setsdist] = useState(()=>{
    try{
      const item =window.localStorage.getItem('sdist');
      return item ? JSON.parse(item) :{}
    }catch(error){
      console.log(error);
      return {}
    }
  });

  useEffect(() => {
    localStorage.setItem('sdist',JSON.stringify(sdist))
  },[sdist]);

  
  const [user, setuser] = useState(()=>{
    try{
      const item =window.localStorage.getItem('user');
      return item ? JSON.parse(item) :{}
    }catch(error){
      console.log(error);
      return {}
    }
  });

  useEffect(() => {
    localStorage.setItem('user',JSON.stringify(user))
  },[user]);

  return (
    <>
    <Usercontext.Provider value={{user,setuser}}>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<MainHome />}>
            <Route index element={<LoginMain />} />
            <Route path='userRegistration' element={<Registration />} />
            <Route path='userLogin' element={<Login />} />
          </Route>

          <Route path='/adminMain' element={<AdminMain />}>
            <Route index element={<AddTour />} />
            <Route path='addguide' element={<AddGuide />} />
            <Route path='addcab' element={<AddCab />} />
            <Route path='bookings' element={<Bookings sbook={sbook} setsbook={setsbook}/>} />
            <Route path='report' element={<Reports />} />
            <Route path='usermanage' element={<UserManage />} />
            <Route path='cabmanage' element={<CabManage />} />
            <Route path='guidemanage' element={<GuideManage />} />
            <Route path='addcategory' element={<Addcategory/>} />
            <Route path='adddistrict' element={<Adddistricts/>} />
            <Route path='booking' element={<Booking sbook={sbook} setsbook={setsbook}/>} />
            <Route path='addspots' element={<AddSpots/>} />
          </Route>
          <Route path='userMain' element={<UserMain />}>
            <Route index element={<UserHome sdist={sdist} setsdist={setsdist} setcategory={setcategory} mainbooking={mainbooking} setmainbooking={setmainbooking}/>} />
            <Route path='viewTour' element={<ViewTour sbook={sbook} setsbook={setsbook}/>} />
            <Route path='viewcategory' element={<ViewCategory  sdist={sdist} setsdist={setsdist} category={category} mainbooking={mainbooking} setmainbooking={setmainbooking}/>}/>
            <Route path='viewHistory' element={<ViewHistory />} />
            <Route path='booking' element={<Booking sbook={sbook} setsbook={setsbook}/>} />
            <Route path='packagebooking' element={<PackageBooking mainbooking={mainbooking} setmainbooking={setmainbooking}/>}/>
            <Route path='uprofile' element={<UProfile/>}/>
            <Route path='category' element={<Categories setcategory={setcategory}/>}/>
            <Route path='planner' element={<Planner sdist={sdist} setsdist={setsdist} category={category}/>}/>
          </Route>
          <Route path='/cabMain' element={<CabMain />}>
            <Route index element={<Confirmride sbook={sbook} setsbook={setsbook}/>} />
            <Route path='raidstory' element={<Raidstory />} />
            <Route path='cbprofile' element={<CbProfile />} />
            <Route path='booking' element={<Booking sbook={sbook} setsbook={setsbook}/>} />
          </Route>
          <Route path='/guidmain' element={<GuideMain />}>
            <Route index element={<AvailableTRips  sbook={sbook} setsbook={setsbook}/>} />
            <Route path='guideprofile' element={<GuideProfile />} />
            <Route path='booking' element={<Booking sbook={sbook} setsbook={setsbook}/>} />
          </Route >
        </Routes>
      </BrowserRouter>
      </Usercontext.Provider>
    </>
  );
}

export default App;