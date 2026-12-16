import { ChangeDetectorRef, Component } from '@angular/core';
import { Router } from '@angular/router';
import { defineCustomElements } from '@ionic/pwa-elements/loader';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  offline = !navigator.onLine;

  constructor(private router: Router, private cdr: ChangeDetectorRef) {
    defineCustomElements(window);
    window.addEventListener('online', () => {
      this.offline = false;
      this.cdr.detectChanges();
    });
    window.addEventListener('offline', () => {
      this.offline = true;
      this.cdr.detectChanges();
    });

    const savedDarkMode = localStorage.getItem('app_dark_mode');
    if (savedDarkMode == 'true') {
      document.documentElement.classList.add('ion-palette-dark');
    } else {
      document.documentElement.classList.remove('ion-palette-dark');
    }
  }

  // Halaman /products punya cache IndexedDB sendiri, jadi tidak ditutupi layar fallback
  isProductsPage(): boolean {
    return this.router.url.indexOf('/products') === 0;
  }

  bukaProdukOffline() {
    this.router.navigate(['/products']).then(() => {
      this.cdr.detectChanges();
    });
  }
}
