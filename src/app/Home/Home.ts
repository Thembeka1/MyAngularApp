import { Component } from '@angular/core';
import { AboutUs } from '../about-us/about-us';
import { Services } from '../Services/Services';
import { ContactUs } from '../contact-us/contact-us';
import { Glow } from '../Glow/Glow';

@Component({
  selector: 'app-Home',
  imports: [AboutUs,Services,ContactUs,Glow],
  standalone: true,
  templateUrl: './Home.html',
  styleUrl: './Home.css',
})
export class Home {}
