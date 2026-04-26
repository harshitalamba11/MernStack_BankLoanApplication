import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
})
export class Register {
  fullName="";
  email="";
  password="";
  phone="";
  dob="";
  gender="";
  city="";
  state="";
  pincode="";
  pan="";
  aadhaar="";
  
  constructor(private router: Router) {}

  onRegister=async()=>{
    const res=await fetch("http://localhost:5000/bankloan/user/register",{
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        fullName: this.fullName,
        email: this.email,
        password: this.password,
        phone: this.phone,
        dob: this.dob,
        gender: this.gender,
        city: this.city,
        state: this.state,
        pincode: this.pincode,
        pan: this.pan,
        aadhaar: this.aadhaar
      })

      
    })
    if(res.ok){
        console.log("User registered!");
        this.router.navigate(['/login']);
    }
      else{
        console.log("Not Registered...");
      }
    this.fullName="";
    this.email="";
    this.password="";
    this.phone="";
    this.dob="";
    this.gender="";
    this.city="";
    this.state="";
    this.pincode="";
    this.pan="";
    this.aadhaar="";
  }
  
}
