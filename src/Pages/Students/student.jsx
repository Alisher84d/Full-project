import './student.css'
import Sidebar from '../../Components/sidebar/sidebar';
import sort from '../../assets/sort 1.png'
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { FaRegBell } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { FaRegCircleLeft } from "react-icons/fa6";
import { toast } from 'react-toastify';
import { ToastContainer } from 'react-toastify';
import axios from 'axios';
import 'react-toastify/dist/ReactToastify.css';
import { useEffect } from 'react';
import { CiEdit } from "react-icons/ci";
import { MdDeleteOutline } from "react-icons/md";
import Elite from '../../assets/image.png'
function Student() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [enroll, setEnroll] = useState("");
    const [date, setDate] = useState("");

    let [search, setSearch] = useState('')
    const [user, setUser] = useState([])
    function Submit(e) {
        e.preventDefault()
        if (name.trim() != '' && email.trim() != '' && phone.trim() != '' && enroll.trim() != '' && date.trim() != '') {
            toast.success("Qo'shildi")
            setOff(false)
            axios.post('http://localhost:3000/students', {
                name: name,
                email: email,
                phone: phone,
                enroll: enroll,
                date: date,
            })
         
        } else {
            toast.warn("Bo'sh joylarni to'ldiring")
        }
    }

    let [off, setOff] = useState(false)
    let Cont = () => {
        if (off == false) {
            setOff(true)
        }
        else {
            setOff(false)
        }

    }
     
    function GetCourse(){
 axios.get('http://localhost:3000/students')
            .then((response) => setUser(response.data))
}
      useEffect(() => {
       GetCourse()

    }, [])
    GetCourse()
    function Del(id) {
        toast.success("O'chirildi")
        axios.delete(`http://localhost:3000/students/${id}`)
            .then(() => {
                setUser(user.filter(item => item.id !== id))
            })

    }

    return (
        <main className='main-2'>
            <Sidebar />
            <section className="section-students">
                <div className="home-4">
                    <Link to={'/Home'}>
                        <FaRegCircleLeft className='im' />
                    </Link>


                    <CiSearch className='id' />
                    <input className='i2' type="text" placeholder='Search' onChange={(e) => setSearch(e.target.value)} />
                    <FaRegBell className='im' />
                </div>
                <div className="COURSE-1">
                    <h1>Students</h1>

                    <div>
                        <img src={sort} alt="" />
                        <button className='add' onClick={Cont} >ADD NEW Student</button>
                    </div>
                </div>
                <br />
                <div className="category2">
                    <p>Name</p>
                    <p>Email</p>
                    <p>Phone</p>
                    <p>Enroll number</p>
                    <p className='doa'>Date of admission</p>
                </div>
                <hr />


                {off ? (<div className="course-2">
                    <form action="" className='form-3'>
                        <h1>add a new Student</h1>
                        <input
                            type="text"
                            placeholder='enter the Name'
                            onChange={(e) => setName(e.target.value)}
                        />
                        <input
                            type="email"
                            placeholder='enter the email'
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <input
                            type="tel"
                            placeholder='enter the phone'
                            onChange={(e) => setPhone(e.target.value)}
                        />
                        <input
                            type="number"
                            placeholder='enter the enroll number'
                            onChange={(e) => setEnroll(e.target.value)}
                        />
                        <input
                            type="date"
                            placeholder='Enter the Started date'
                            onChange={(e) => setDate(e.target.value)}
                        />
                        <button className='add2' onClick={Submit}>Add</button>
                    </form>

                </div>) : (<div className='s-cont'>
                    {

                        user.filter(data => data.name.toLowerCase().includes(search.toLowerCase())).map((data) => (
                            
                            <div className='course2' key={data.id}>
                                <p className='im-p'><img src={Elite} alt="" /><p>{data.name.slice(0, 12)}</p></p>
                                <p>{data.email.slice(0, 4) + '...' + data.email.slice(10)}</p>
                                <p style={{ fontSize: "12px" }}>{data.phone}</p>
                                <p>{data.enroll}</p>
                                <p>{data.date}</p>
                                <p className='ic-c'><CiEdit className='ic' /> <MdDeleteOutline className='ic' onClick={() => Del(data.id)} /></p>
                            </div>
                        ))


                    }

                </div>)}

            </section>
        </main>
         
    )
    
}

export default Student;