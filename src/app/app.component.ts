import { Component } from '@angular/core';
import { defineCustomElements } from '@ionic/pwa-elements/loader';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  offline = !navigator.onLine;

  constructor() {
    defineCustomElements(window);
    window.addEventListener('online', () => this.offline = false);
    window.addEventListener('offline', () => this.offline = true);

    const savedDarkMode = localStorage.getItem('app_dark_mode');
    if (savedDarkMode == 'true') {
      document.documentElement.classList.add('ion-palette-dark');
    } else {
      document.documentElement.classList.remove('ion-palette-dark');
    }
  }
}
