import { Component } from '@angular/core';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  standalone: false,
})
export class SettingsPage {
  isDarkMode: boolean = false;

  constructor() {
    this.isDarkMode = (localStorage.getItem('app_dark_mode') ?? 'false') == 'true';
  }

  toggleDarkMode() {
    document.documentElement.classList.toggle('ion-palette-dark', this.isDarkMode);
    localStorage.setItem('app_dark_mode', this.isDarkMode.toString());
  }
}
