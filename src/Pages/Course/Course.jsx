    import './Course.css'
    import { FaRegBell } from "react-icons/fa";
    import { CiSearch } from "react-icons/ci";
    import { FaRegCircleLeft } from "react-icons/fa6";
    import Sidebar from '../../Components/sidebar/sidebar';
    import sort from '../../assets/sort 1.png'
    import { useState } from 'react';
    import { Link } from 'react-router-dom';
    import axios from 'axios';
    import { useEffect } from 'react';
    import { CiEdit } from "react-icons/ci";
    import { MdDeleteOutline } from "react-icons/md";
    import { toast } from 'react-toastify';
    import { ToastContainer } from 'react-toastify';
    import 'react-toastify/dist/ReactToastify.css';
    import 'react-toastify/dist/ReactToastify.css';

    function Course(){
        const [input6, setInput6] = useState("");
        const [input7, setInput7] = useState("");
        const [input8, setInput8] = useState("");
        const [input9, setInput9] = useState("");
        const [input10, setInput10] = useState("");
        let[search,setSearch] = useState('')
        const [user, setUser] = useState([])
        
        function Submit(e){
            e.preventDefault()
            if(input6.trim() != '' && input7.trim() != '' && input8.trim() != '' && input9.trim() != '' && input10.trim() !='' ){
                toast.success("Qo'shildi")
                setOff(false)
    axios.post('http://localhost:3000/course', {
    category: input6,
    price: input7,
    duration: input8,
    date: input9,
    teacher: input10,
    })} else{
    toast.warn("Bo'sh joylarni to'ldiring")
    }
    }

    function Del(id){
        toast.success("O'chirildi")
    axios.delete(`http://localhost:3000/course/${id}`)
    .then(() => {
        setUser(user.filter(item => item.id !== id))
        })

    }


        let[off,setOff] = useState(false)
        let Cont = ()=>{
            if(off ==false){
            setOff(true)}
            else{
                setOff(false)
            }
        
        }
        function getStudents(){
              axios.get('http://localhost:3000/course')
        .then((response) => setUser(response.data))
        }
        useEffect(() => {
      getStudents()
        
    }, [])
    getStudents()
        return(
            <main className='main-2'>
                <ToastContainer />
            <Sidebar/>
            <section className="section-course">
                <div className="home-4">
                    <Link to={'/Home'}>
                    <FaRegCircleLeft className='im'/>
                    </Link>
                    
                    
                <CiSearch className='id'/>
                <input className='i2' type="text" placeholder='Search' onChange={(e)=>setSearch(e.target.value)}/>
                <FaRegBell  className='im'/>
                    </div>
                    <div className="COURSE-1">
    <h1>Course</h1>

    <div>
        <img src={sort} alt="" />
        <button className='add' onClick={Cont}>ADD NEW COURSE</button>
    </div>
                    </div>
                    <div className="category">
                        <p>Category</p>
                        <p>Price/month</p>
                        <p>Duration</p>
                        <p>Date</p>
                        <p>Teacher</p>
                    </div>
                    <hr />
            { off? (<div className="course-2">
                <form action="" className='form-2'>
                    <h1>add a new course</h1>
                    <input type="text" placeholder='enter the category' onChange={(e)=>{setInput6(e.target.value)}}/>
                    <input type="number" placeholder='enter the price/month' onChange={(e)=>{setInput7(e.target.value)}}/>
                    <input type="number" placeholder='enter the Duration' onChange={(e)=>{setInput8(e.target.value)}}/>
                    <input type="date" placeholder='Enter the Started date' onChange={(e)=>{setInput9(e.target.value)}}/>
                    <input type="name" placeholder='enter the teacher' onChange={(e)=>{setInput10(e.target.value)}}/>
                    <button className='add2' onClick={Submit} >Add</button>
                </form>
                </div>
                ) : (<div className='c-cont'>
                    {
                    
    user.filter(data=>data.category.toLowerCase().includes(search.toLowerCase())).map((data)=>(
                            <div className='course' key={data.id}>
                    <p>{data.category.slice(0,14)}</p>
                    <p>{data.price}$</p>
                    <p>{data.duration} months</p>
                    <p>{data.date}</p>
                    <p>{data.teacher.slice(0,12)}</p>
                    <p className='ic-c'><CiEdit className='ic' /> <MdDeleteOutline className='ic' onClick={()=>Del(data.id)} /></p>
                            </div>
                        ))
                        

                    }
                    
                </div>)}
                </section>  
            </main>
        )
    }

    export default Course