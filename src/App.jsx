import './App.css'
import Login from './Pages/Login/Login'
import { Route } from 'react-router-dom'
import { Routes } from 'react-router-dom'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Course from './Pages/Course/Course';
import Home from './Pages/Home/Home';
import Student from './Pages/Students/student';
function App() {


  return (
    <>
    <Routes>
<Route path='/' element={ <Login/>}/>
<Route path='/Home' element={<Home/>}/>
<Route path='/course' element={<Course/>}/>
<Route path='/students' element={<Student/>}/> 
    </Routes>
    <ToastContainer/>
    </>
  )
}

export default App
