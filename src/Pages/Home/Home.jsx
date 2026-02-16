import './Home.css'
import Sidebar from '../../Components/sidebar/sidebar';
import { FaRegBell } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { FaRegCircleLeft } from "react-icons/fa6";
import { PiStudent } from "react-icons/pi";
import { CiBookmark } from "react-icons/ci";
import { RiMoneyDollarBoxLine } from "react-icons/ri";
import { IoPersonOutline } from "react-icons/io5";
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
function Home(){
    let[count,setCount] = useState(0)
   let[count1,setCount1] = useState(0)
  
    
    
         useEffect(() => {
    axios.get('http://localhost:3000/course')
      .then((response) => setCount(response.data.length))
      
  }, [])
      useEffect(() => {
    axios.get('http://localhost:3000/students')
      .then((response) => setCount1(response.data.length))
      
  }, [])
    return(
        <main>
<Sidebar/>
<section className="section-home">
    <div className="home-1">
        <FaRegCircleLeft className='im'/>
       
<CiSearch className='in'/>
<input className='i1' type="text" placeholder='Search'/>
 <FaRegBell  className='im'/>
    </div>

    <div className="home-2">
        <Link to='/students' className='c-c'>
<div className='d1'>
    <div>
 <PiStudent className='zm'/>
        <p>Students</p>
    </div>
     <div className='d-6'>
        <h1>{count1}</h1>
     </div>
</div>
</Link>
<Link to='/course' className='c-c'>
<div className='d2'>
    <div>

<CiBookmark className='lm'/>
    <p>Course</p>
    </div>
     <div className='d-6'>
        <h1>{count}</h1>
     </div>

</div>
</Link>
<div className='d3'>
   <div>  <RiMoneyDollarBoxLine className='km'/>
     <p>Payments</p></div>
     <div className='d-5'>
        <h1>790 000 UZS</h1>
     </div>
</div>
<div className='d4'>
    <div>
        <IoPersonOutline className='jm'/>
        <p>Users</p>
    </div>
     <div className='d-6'>
        <h1>3</h1>
     </div>
</div>
    </div>

</section>

        </main>
    )
}

export default Home;