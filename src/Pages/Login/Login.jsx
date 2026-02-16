import './Login.css'
import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

function Login(){
    let navigate = useNavigate()
    let[Email,setEmail] = useState()
    let[password,setPassword] = useState()
    function Submit(){
if(Email != 'admin@gmail.com' ){
    toast.warn("email manzili xato")
}

if(password != 'Elite!' ){
    toast.error("parol xato")
}
    if(Email == 'admin@gmail.com' && password =='Elite!'){
navigate('/Home')
toast.success('Muvaffaqiyatli Login')
    }  else{
        toast.error('xatolik, ikkisisni ham qayta tekshiring')
    }
    }

    

    return(
        
        <section className='section-login'>
            <div>
        <div className='div-log1'>
            <h1><span>|</span>CRUD OPERATIONS</h1>
            <h2>Sign In</h2>
            <p>Enter your credentials to access your account</p>
<form action="">
<label htmlFor="">Email</label>
<br />
<input type="email" placeholder='Enter your email' onChange={(e)=>{setEmail(e.target.value)}}/>
<br />
<br />
<label htmlFor="">Password</label>
<br />
<input type="password" placeholder='Enter your password' onChange={(e)=>{setPassword(e.target.value)}}/>
</form>
<button className='log-btn' onClick={Submit}>SIGN IN</button>
        </div>
        <div className='div-log2'><p>Forgot your password?</p><p className='underline'>Reset Password</p></div></div>
        </section>
    )
}

export default Login;