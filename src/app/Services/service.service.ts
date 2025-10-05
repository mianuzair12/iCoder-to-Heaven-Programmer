import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class ServiceService {
private  apiUrl='http://localhost:3000';
  constructor(private http:HttpClient) { }
  isContactPage:boolean=false;
  isAboutPage:boolean=false;
  isHomePage:boolean=false;
  isRoboticsTechnology:boolean=false;
  isAITechnology:boolean=false;
  isSpeechRecogination:boolean=false;
  username:string='';
   setUsername(name: string) {
    this.username = name;
  }

  clearUsername() {
    this.username = '';
  }
  // ✅ POST to register API
  registerUser(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, data);
  }

  // ✅ GET all registered users (for login checking)
  getRegisteredUsers(): Observable<any> {
    return this.http.get(`${this.apiUrl}/register`);
  }

  // ✅ POST to login API
  saveLoginRecord(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, data);
  }

}
