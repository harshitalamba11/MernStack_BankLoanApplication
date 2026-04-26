import { Component, OnInit } from '@angular/core';
import { NgIf } from "@angular/common";
import { RouterLink } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { Inject, PLATFORM_ID } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, NgIf],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  

  // constructor() {}
  sign = false;
  token: any;
  user: any;
  constructor(@Inject(PLATFORM_ID) private platformId: Object ) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      const token = localStorage.getItem("token");
      const user= localStorage.getItem("user");

      if (token) {
        this.token=token;
        this.user = JSON.parse(user || "{}");
        this.sign = true;
      } else {
        this.sign = false;
      }
    }
  }
  onLogout(){
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    this.sign = false;
  }
  hover = false;
  sethover(){
    this.hover=true;
  }
  removehover(){
    this.hover=false;
  }

}