import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
constructor(public router:Router){}
form = {
    firstname: '',
    lastname: '',
    email: '',
    password: '',
    phone: '',
    message: '',
    check: false
  };

  whatsapp() {
    const { firstname, lastname, email, password, phone, message, check } = this.form;

    if (!check) {
      alert('Please accept the terms to proceed.');
      return;
    }

    const url = `https://wa.me/+923077768525?text=` +
      `FirstName : ${firstname}%0a` +
      `LastName : ${lastname}%0a` +
      `Email : ${email}%0a` +
      `Password : ${password}%0a` +
      `Phone : ${phone}%0a` +
      `Message : ${message}`;

    window.open(url, '_blank')?.focus();
  }
}
