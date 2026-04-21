import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import "./Navbar.css"; 
import { useState } from 'react';
import { useEffect } from 'react';

const Navbar = () => {
    const [sign,setsign] = useState(false);
    const location = useLocation();
    const [hover,sethover]= useState(false);
    const [id,setid]= useState(0);
    const [name,setname]= useState(0);
    // let user= "";
    const logout=()=>{
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        setsign(false);
    }
    useEffect(()=>{
        const user= localStorage.getItem("user");
        const data= localStorage.getItem("data");
        if(user){
            const data = JSON.parse(user);   // convert string → object
            setid(data.id);
            setname(data.name);
            setsign(true);
        }
        else{
            setsign(false);
        }
    },[location])
    // try{
    //     const user= localStorage.getItem("user");
    // }catch(err){
    //     console.log(err);
    // }
  return (
    <nav className="navbar">
      <div className="nav-left">
        <img src="../assets/hero.png" alt="logo" className="logo" />
        <span className="title">BankLoan</span>
      </div>

      <div className="nav-right">
        <Link to="/apply">Apply</Link>
        <Link to="/applications">Applications</Link>
        { (sign) ?
            <div 
            className="profile-wrapper"
            onMouseEnter={() => sethover(true)}
            onMouseLeave={() => sethover(false)}
          >
            <Link to="/profile">Profile</Link>

            {hover && (
              <div className="hoverprofile">
                <p>{name}</p>
                <p>{id}</p>
                <p className="logout" onClick={logout}>Logout</p>
              </div>
            )}
          </div>
            :
            (<Link to="/login">Login</Link>)
        }
    
      </div>
    </nav>
  )
}

export default Navbar