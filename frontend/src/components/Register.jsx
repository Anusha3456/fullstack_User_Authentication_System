import { useState } from "react";
import './register.css'
const Register = () => {
    const [form, setForm] = useState({ username: '', email: '', password: '' });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const response = await fetch('http://localhost:3000/api/user/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(form)
        });
        const data = await response.json();
        if (response.ok) {
            alert('Registered successfully');
        } else {
            alert(data.message);
        }
    }

    return (
        <div className="register-container">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2>Create Account</h2>
        <input type="text" name="username" placeholder="Username" value={form.username}  onChange={handleChange}
        />
        <input type="email" name="email" placeholder="Email"  value={form.email} onChange={handleChange}
        />
        <input type="password" name="password" placeholder="Password" value={form.password}
          onChange={handleChange}
        />
        <button type="submit">Register</button>
        <h6><a href="/Login">Back to Login</a></h6>
      </form>
    </div>
    )
}

export default Register;
