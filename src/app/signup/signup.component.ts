import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { log } from 'console';
import { Router } from '@angular/router';
import { ServiceService } from '../Services/service.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent implements OnInit {
  constructor(private router : Router,public serviceService:ServiceService){}
registerForm=new FormGroup({
  fname:new FormControl('',[Validators.required]),
  lname:new FormControl('',[Validators.required]),
  email:new FormControl('',[Validators.required,Validators.maxLength(50),Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$')]),
  password:new FormControl('',[Validators.required,Validators.minLength(5)]),
  // cPassword:new FormControl('',[Validators.required,Validators.minLength(5)]),
 
})
get fname(){
  return this.registerForm.get('fname');
}
get lname(){
  return this.registerForm.get('lname')
}
get email(){
  return this.registerForm.get('email');
}
get password(){
  return this.registerForm.get('password');
}
// get cPassword(){
//   return this.registerForm.get('cpassword');
// }
ngOnInit(): void {
  this.serviceService.username='';
}
// submitForm(){
// console.log(this.registerForm.value)
// // this.registerForm.reset()
// let mail=this.registerForm.value.email ?? '';
// let password=this.registerForm.value.password ?? '';
// let fname=this.registerForm.value.fname ?? '';
// let lname=this.registerForm.value.lname ?? '';

//  localStorage.setItem('Email',mail)
//  localStorage.setItem('Password',password)
//  localStorage.setItem('fname',fname)
//  localStorage.setItem('lname',lname)
// alert('You are register Successfully!')
// }
submitForm() {
  if (this.registerForm.invalid) return;

  const userData = this.registerForm.value;

  // ✅ Save in API
  this.serviceService.registerUser(userData).subscribe({
    next: (res) => {
      // ✅ Save also in localStorage
      localStorage.setItem('Email', userData.email ?? '');
      localStorage.setItem('Password', userData.password ?? '');
      localStorage.setItem('fname', userData.fname ?? '');
      localStorage.setItem('lname', userData.lname ?? '');

      alert('You are registered successfully!');
      this.router.navigate(['/login']);
    },
    error: (err) => {
      console.error('Registration failed:', err);
      alert('Error during registration!');
    }
  });
}

gotoLogin(){
this.router.navigate(['/login'])
}
}
