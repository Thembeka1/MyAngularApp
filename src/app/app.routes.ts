import { Routes } from '@angular/router';
import { AboutUs } from './about-us/about-us';
import { ContactUs } from './contact-us/contact-us'; 
import { Services } from './Services/Services';
import { Home } from './Home/Home';
import { Glow } from './Glow/Glow';

export const routes: Routes = [
  { path: '', component: Home },        // default page when app opens
  { path: 'home', component: Home },
  { path: 'about', component: AboutUs },
  { path: 'services', component: Services },
  { path: 'contact', component: ContactUs },
  { path: 'Glow', component: Glow },

  { path: '**', redirectTo: '' }        // if wrong URL -> go home
];