import './sidebar.css'
import { IoHomeOutline } from "react-icons/io5";
import { CiBookmark } from "react-icons/ci";
import { PiStudent } from "react-icons/pi";
import { RiMoneyDollarBoxLine } from "react-icons/ri";
import { LuFileChartColumn } from "react-icons/lu";
import { IoIosSettings } from "react-icons/io";
import { GiExitDoor } from "react-icons/gi";
import { Link } from 'react-router-dom';
import Elite from '../../assets/image.png'
function Sidebar(){
    return(
        <section className='section-sidebar'>
        <div className="side-1">
            <h1 className='CRUD'><span>|</span>CRUD OPERATIONS</h1>
            <div>
                <img className='Elite-img' src={Elite} alt="" />
                <h2>GG丨ELITE彡</h2>
                <h3>Admin</h3>
            </div>
        </div>
        <div className="side-2">
        <Link to="/Home" className="nav-link">
  <div className="nav-item">
    <IoHomeOutline className='gm' />
    <b>Home</b>
  </div>
</Link>

<Link to="/course" className="nav-link">
  <div className="nav-item">
    <CiBookmark className='gm'/>
    <b>Course</b>
  </div>
</Link>

<Link to="/students" className="nav-link">
  <div className="nav-item">
    <PiStudent className='gm'/>
    <b>Students</b>
  </div>
</Link>

<Link to={'/Home'}  className="nav-link">
  <div className="nav-item">
    <RiMoneyDollarBoxLine className='gm'/>
    <b>Payment</b>
  </div>
</Link>

<Link to={'/Home'} className="nav-link">
  <div className="nav-item">
    <LuFileChartColumn className='gm'/>
    <b>Report</b>
  </div>
</Link>

<Link to={"/"}  className="nav-link">
  <div className="nav-item">
    <IoIosSettings className='gm' />
    <b>Settings</b>
  </div>
</Link>

        </div>
        <Link to={'/'} className="side-3">
            <button>
            <p>Log Out</p>
<GiExitDoor />
</button>
        </Link>
        </section>
    )
}

export default Sidebar;