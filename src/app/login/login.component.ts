import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { log } from 'console';
import { Router } from '@angular/router';
import { ServiceService } from '../Services/service.service';
class Model{
  email:string='';
  password:any=null;
}
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent  {
  user=new Model();
  userName:string='';
  constructor(private router:Router, private serviceService:ServiceService){}
// userLogin(val:any){
// console.log(val)
// let mail=localStorage.getItem('Email');
// let password=localStorage.getItem('Password');
// let fname=localStorage.getItem('fname');
// let lname=localStorage.getItem('lname');
// this.userName=fname || '';
// this.userName=lname || '';
// if(this.user.email==mail && this.user.password==password){
//  localStorage.setItem('Email',this.user.email)
//  localStorage.setItem('Password',this.user.password)
//  this.router.navigate(['/robotics'])
// }
// else{
//   alert('Please Loggin')
// }
// }
userLogin(formValue: any) {
  const inputEmail = this.user.email.trim().toLowerCase();
  const inputPassword = String(this.user.password).trim();

  // ✅ Get data from API
  this.serviceService.getRegisteredUsers().subscribe({
    next: (users) => {
      const foundUser = users.find(
        (u: any) =>
          u.email.toLowerCase() === inputEmail &&
          u.password === inputPassword
      );

      if (foundUser) {
        const fullName = `${foundUser.fname} ${foundUser.lname}`;
        this.serviceService.setUsername(fullName);

        // ✅ Save login record in API
        this.serviceService.saveLoginRecord({
          email: foundUser.email,
          password: foundUser.password,
        }).subscribe();

        // ✅ Also save in localStorage
        localStorage.setItem('Email', foundUser.email);
        localStorage.setItem('Password', foundUser.password);
        localStorage.setItem('fname', foundUser.fname);
        localStorage.setItem('lname', foundUser.lname);
        localStorage.setItem('username', fullName);

        alert('Login successful!');
        this.router.navigate(['/robotics']);
      } else {
        alert('Invalid email or password!');
      }
    },
    error: (err) => {
      console.error('Error fetching users:', err);
      alert('Server error!');
    }
  });
}

// userLogin(val: any) {
//   console.log(val);

//   const storedEmail = localStorage.getItem('Email') ?? '';
//   const storedPassword = localStorage.getItem('Password') ?? '';
//   const fname = localStorage.getItem('fname') ?? '';
//   const lname = localStorage.getItem('lname') ?? '';

//   const inputEmail = this.user.email.trim().toLowerCase();
//   const inputPassword = String(this.user.password).trim();

//   if (inputEmail === storedEmail && inputPassword === storedPassword) {
//     const fullName = `${fname} ${lname}`;
//     this.serviceService.setUsername(fullName); // ✅ set name for navbar

//     // optional: persist username
//     localStorage.setItem('username', fullName);

//     this.router.navigate(['/robotics']); // ✅ Navigate to robotics
//   } else {
//     alert('Please login with correct credentials');
//   }
// }


gotoSignup(){
this.router.navigate(['/signup'])
}
// robotics(){
//   this.router.navigate(['/robotics'])
// }
  // Login(formValue: any) {
  //   // Here, you'd normally validate credentials with a backend.

  //   if (formValue.email === 'uzairmian395@gmail.com' && formValue.password === '12345') {
  //     this.service.setUsername('Uzair'); // ✅ set username
  //     localStorage.setItem('username', 'Uzair');
  //     this.router.navigate(['/']); // ✅ redirect to home (or dashboard)
  //   } else {
  //     alert('Invalid login');
  //   }
  // }
}
