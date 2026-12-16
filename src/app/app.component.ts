import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
<<<<<<< HEAD
  offline = !navigator.onLine;
  constructor() {
    window.addEventListener('online', () => this.offline = false);
    window.addEventListener('offline', () => this.offline = true);
=======
  constructor() {
    const savedDarkMode = localStorage.getItem('app_dark_mode');
    if (savedDarkMode == 'true') {
      document.documentElement.classList.add('ion-palette-dark');
    } else {
      document.documentElement.classList.remove('ion-palette-dark');
    }
>>>>>>> a90d96faf88a8e1df66b567060ea96c6207fc8a7
  }
}
