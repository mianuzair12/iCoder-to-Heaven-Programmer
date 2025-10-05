import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { ServiceService } from '../Services/service.service';
import { filter } from 'rxjs';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  currentUrl: string = 'dropdown';
  constructor(public router: Router, public serviceServices: ServiceService) { }

  ngOnInit() {
    // this.serviceServices.username=''
      const savedUsername = localStorage.getItem('username');
  if (savedUsername) {
    this.serviceServices.username = savedUsername;
  }
  this.router.events.pipe(
    filter((event: any | null): event is NavigationEnd => event instanceof NavigationEnd)
  ).subscribe((event: NavigationEnd) => {
    this.updateNavVisibility(event.urlAfterRedirects);
  });
//   const savedUsername = localStorage.getItem('username');
// if (savedUsername) {
//   this.serviceServices.setUsername(savedUsername);
// }

}

updateNavVisibility(url: string): void {
  this.serviceServices.isContactPage = url.includes('/contact');
  this.serviceServices.isAboutPage = url.includes('/about');
  this.serviceServices.isHomePage = url === '/' || url.includes('/home');
  this.serviceServices.isRoboticsTechnology =
    url.includes('/robotics') || url.includes('/ai') || url.includes('/speechrecogination');
    // this.serviceServices.username='uzair';
}
 logout(){
  this.router.navigate(['/home'])
 }
}


  //   isTopicPage(): boolean {
  //   return this.currentUrl.includes('/robotics') || 
  //          this.currentUrl.includes('/ai') || 
  //          this.currentUrl.includes('/speechrecogination');
  // }

