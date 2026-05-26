import { Component, inject } from '@angular/core';
import {Booking} from '../booking'


@Component({
  selector: 'app-Services',
  imports: [],
  templateUrl: './Services.html',
  styleUrl: './Services.css',
})
export class Services {

  service = inject(Booking);

  serviceslist = this.service.getServices(); 

}
