import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom';

const Login = () => {
  const [email, setemail] = useState('')
  const [password, setpassword] = useState('')
  const [err, setErr] = useState('')
  const navigate = useNavigate()
  const location = useLocation();
    

  const login = async (e) => {
    e.preventDefault();

    if (email === '' || password === '') {
      setErr("Fill the complete details")
      return
    }

    try {
      const res = await fetch("http://localhost:5000/bankloan/user/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      })

      const data = await res.json()

      if (res.ok) {
        localStorage.setItem("user", JSON.stringify(data.user))
        localStorage.setItem("token", data.token);


        navigate("/home");
      } else {
        setErr(data.message)
      }

    } catch (error) {
      setErr("Server error")
    }
  }

  return (
    <div>
      <h1>Login</h1>

      {err && <p style={{ color: "red" }}>{err}</p>}

      <form onSubmit={login}>
        <h3>Email</h3>
        <input
          type="email"
          placeholder="enter the email"
          value={email}
          onChange={(e) => setemail(e.target.value)}
        />

        <h3>Password</h3>
        <input
          type="password"
          placeholder="enter the password"
          value={password}
          onChange={(e) => setpassword(e.target.value)}
        />
        <p>Doesn't have an account? <Link to="/register">Register</Link></p>
        <button type="submit">Login</button>
      </form>
    </div>
  )
}

export default Login