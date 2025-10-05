import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-crousal',
  templateUrl: './crousal.component.html',
  styleUrl: './crousal.component.css'
})
export class CrousalComponent {
  constructor(private router:Router){}
webDevelop(){
this.router.navigate(['/webdevelop'])
}
cyberSecurity(){
this.router.navigate(['/cyberSecurity'])
}
}
