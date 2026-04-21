import React from 'react'
import { useState } from 'react'
const Register = () => {
    const [form,setform] = useState({
        city:"",
        state:"",
        pincode:"",
        fullName:"",
        email:"",
        number:"",
        gender:"",
        password:"",
        aadhaar:"",
        pan:"",
        phone:""

    })
    const handleChange = (e) =>{
        setform({
            ...form,
            [e.target.name]: e.target.value
        })
    }
    const change = async(city) =>{
        try{
            const res= await fetch(`https://nominatim.openstreetmap.org/search?city=${city}&countrycodes=in&format=json&addressdetails=1`)
            const data= await res.json();
            const info = data?.[0]?.address;
            setform({...form,
                city: city,
                state: info.state,
                pincode: info.postcode
            })
        }catch(err){
            console.log(err);
        }
    }
//     const change = async (city) => {
//     try{
//         const res = await fetch(
//             `https://api.postalpincode.in/postoffice/${city}`
//         )

//         const data = await res.json()
//         const info = data?.[0]?.PostOffice?.[0]

//         setform(prev => ({
//             ...prev,
//             city: city,
//             state: info?.State || "",
//             pincode: info?.Pincode || ""
//         }))
//     }catch(err){
//         console.log(err)
//     }
// }
    const submit= async(e) => {
        e.preventDefault();
        try{
            const res=await fetch(`http://localhost:5000/bankloan/user/register`,{
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(form)
            })
            setform({
                city:"",
                state:"",
                pincode:"",
                fullName:"",
                email:"",
                number:"",
                gender:"",
                password:"",
                aadhaar:"",
                pan:"",
                phone:"",
                dob:""
            })
        }
        catch(err){
            console.log(err);
        }
    }
  return (
    <div>
      <form onSubmit={submit}>
        <h3>Full Name: </h3>
        <input type="text" placeholder="Enter your name" name="fullName" value={form.fullName} onChange={handleChange}></input>
        <h3>Email: </h3>
        <input type="email" placeholder="Enter your Email" name="email" value={form.email} onChange={handleChange}></input>
        <h3>Password: </h3>
        <input type="text" placeholder="Enter your password" name="password" value={form.password} onChange={handleChange}></input>
        <h3>Phone: </h3>
        <input type="tel" pattern="[0-9]{10}" maxLength={10} placeholder="Enter you phone number" name="phone" value={form.phone} onChange={handleChange}></input>
        <h3>Date of Birth: </h3>
        <input type="date" placeholder="Enter you birthdate" name="dob" value={form.dob} onChange={handleChange}></input>
        <h3>Gender: </h3>
        <select name="gender" onChange={handleChange} value={form.gender}>
            <option value="" >Select</option>
            <option value="male" >Male</option>
            <option value="female" >Female</option>
            <option value="other" >Other</option>
        </select>
        {/* <div style="margin:3px"></div> */}
        <hr></hr>

        <h2>Permanent Address</h2>
        <h3>City: </h3>
        <input
            type="text"
            name="city"
            value={form.city}
            onChange={handleChange}
            onBlur={(e)=> change(e.target.value)}
        />
        <h3>State: </h3>
        <input type="text" placeholder="Enter you state" name="state" value={form.state} onChange={handleChange}></input>
        <h3>Pincode</h3>
        <input type="text" placeholder="Enter the pincode" name="pincode" value={form.pincode} onChange={handleChange}></input>
        <hr></hr>
        <h2>Document Info</h2>
        <h3>PAN: </h3>
        <input type="text" placeholder="PAN Card Number" name="pan" value={form.pan} onChange={handleChange}></input>
        <h3>Aadhar Card</h3>
        <input type="text" placeholder='Aadhar Card Number' name="aadhaar" value={form.aadhaar} onChange={handleChange}></input>
        <button type="submit">Register</button>

      </form>
    </div>
  )
}

export default Register
