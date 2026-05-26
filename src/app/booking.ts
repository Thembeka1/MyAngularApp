import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})

export class Booking {

  serviceslist = [
    { id:1, name: 'Haircut', price: 20 },
    { id:2, name: 'Shave', price: 15 },
    { id:3, name: 'Facial', price: 30 },
  ];

  getServices() {
    return this.serviceslist;
  }

}
