import { Component, inject } from '@angular/core';
import { InjectionToken } from '@angular/core';

export interface Profile {
  firstName: string;
  lastName: string;
  village: string;
  technique: string;
  picUrl:string
}

export class ProfileClass implements Profile {
  firstName = '';
  lastName = '';
  village = '';
  technique = '';
  picUrl= '';

  setInfo(values: { firstName: string; lastName: string; village: string; technique: string; picUrl:string }) {
    this.firstName = values.firstName;
    this.lastName = values.lastName;
    this.village = values.village;
    this.technique = values.technique;
    this.picUrl = values.picUrl;
  }

  getinfo(): string {
    return `${this.firstName} ${this.lastName} ${this.village} ${this.technique}`;
  }

  get backgroundImage(): string {
  return `url(${this.picUrl})`;
}
}

@Component({
  selector: 'app-profile',
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class ProfileComponent { // <-- Make sure the class name matches your file/module
  user1: ProfileClass; // ✅ Define the property

  constructor() {
    this.user1 = new ProfileClass(); // Initialize it
    this.user1.setInfo({
      firstName: 'Minato',
      lastName: 'Namikaze',
      village: 'KonohaGure',
      technique: 'Rasengan',
      picUrl:'assets/minato.jpeg',
    });
  }
}
