import { Component,OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ServiceService } from '../Services/service.service';

@Component({
  selector: 'app-robotics',
  templateUrl: './robotics.component.html',
  styleUrl: './robotics.component.css'
})
export class RoboticsComponent {
constructor(private router:Router,public serviceService:ServiceService){}
ngOnInit(){
   const fname = localStorage.getItem('fname') ?? '';
    const lname = localStorage.getItem('lname') ?? '';
    const fullName = `${fname} ${lname}`.trim(); // Make sure to trim any extra spaces
    this.serviceService.username = `Hello ${fullName}`;
}
}
