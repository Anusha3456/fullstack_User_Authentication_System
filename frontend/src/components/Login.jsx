import { useContext,useState } from "react";
import {Authcontext} from '../context/Authcontext' //AuthContext is imported from a local file — this context likely provides authentication-related functions and state (e.g., login, logout, current user).
import './Login.css'

const Login = () => {
const {login} = useContext(Authcontext) //Uses the AuthContext to obtain a login function (destructured). That function is expected to handle storing the authentication token and updating global auth state.
const[form,setForm]=useState({
    email:"",
    password:""
})

const handleChange = (e) => {
    setForm({...form,[e.target.name]:e.target.value})
}
const handleSubmit=async(e)=>{
    e.preventDefault()//prevents the browser’s default form submission 
    console.log(form);
    const res=await fetch('http://localhost:3000/api/user/login',{// sends a POST request to /api/auth/login.
        method:'POST',
        headers:{'Content-Type':'application/json'},//tells the server the body is JSON.
        body:JSON.stringify(form)//sends the email and password as JSON.
    })
    const data=await res.json() // parse the JSON response from the server.
    if(data.success){
        login(data.token)
        alert("Logged in successfully")
    }else{
        alert(data.message || 'Login failed')
    }
}
return(
     <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login</h2>
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange}
        />
        <button type="submit">Login</button>
        <h6>don't have account <a href="/Register">Register</a></h6>
      </form>
    </div>
)
}
export default Login;