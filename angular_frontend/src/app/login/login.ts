import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
// import { Register } from '../register/register';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email = "";
  password = "";

  constructor(private router: Router) {}
  onLogin=async()=> {
    console.log(this.email, this.password);
    const res= await fetch("http://localhost:5000/bankloan/user/login",{
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: this.email,
        password: this.password
      })
    });
    if (res.ok) {
      const data = await res.json();
      console.log("done", data);
      localStorage.setItem("user",JSON.stringify(data.user));
      localStorage.setItem("token",data.token);
      this.router.navigate(['/']);
    }
    else{
      console.log("Not Found");
      
    }
    this.email = "";
    this.password = "";
  }
}