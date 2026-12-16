import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  offline = !navigator.onLine;
  constructor() {
    window.addEventListener('online', () => this.offline = false);
    window.addEventListener('offline', () => this.offline = true);
  }
}
