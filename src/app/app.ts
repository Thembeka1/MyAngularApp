import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './footer/footer';
import { Nav } from './nav/nav';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,Footer, Nav],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('MyAngularApp');
}
