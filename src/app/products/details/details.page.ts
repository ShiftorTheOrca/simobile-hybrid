import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AnimationController } from '@ionic/angular';
import { Products, Product } from '../../products';
import { Keranjang } from '../../keranjang';

@Component({
  selector: 'app-details',
  templateUrl: './details.page.html',
  styleUrls: ['./details.page.scss'],
  standalone: false,
})
export class DetailsPage implements OnInit {

  id: number = 0;
  display_product: any;
  isLoading: boolean = false;

  // Alert dialog
  alertId: string = 'btn-alert-detail-' + new Date().getTime();
  alertHeader: string = '';
  alertMessage: string = '';
  alertButtons: any[] = ['OK'];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private obj_product: Products,
    private keranjangService: Keranjang,
    private animationCtrl: AnimationController,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.id = params['id_product'];

      this.isLoading = true;
      this.cdr.markForCheck();

      this.obj_product.getProductByID(this.id).subscribe({
        next: (data) => {
          this.isLoading = false;
          this.display_product = data.product;
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error(err);
          this.isLoading = false;
          this.alertButtons = ['OK'];
          this.tampilkanAlert('Error', 'Gagal mengambil detail produk dari server.');
        }
      });
    });
  }

  ionViewWillEnter() {
    if (this.id) {
      this.cdr.detectChanges();
    }
    this.animatePageEnter();
  }

  animatePageEnter() {
    const cardEl = document.querySelector('#detailCard') as HTMLElement;
    if (cardEl) {
      const animation = this.animationCtrl
        .create()                                                     // membuat instance animasi baru
        .addElement(cardEl)                                           // elemen kartu sebagai target animasi
        .duration(450)                                                // durasi animasi (ms)
        .easing('ease-out')                                           // kurva transisi melambat secara natural
        .keyframes([
          { offset: 0, opacity: '0', transform: 'translateY(40px)' }, // titik awal (0%): transparan dan geser ke bawah 40px
          { offset: 1, opacity: '1', transform: 'translateY(0px)' }   // titik akhir (100%): terlihat penuh di posisi normal
        ]);
      animation.play();
    }
  }

  deleteProduct(id: number) {
    this.isLoading = true;
    this.cdr.markForCheck();

    this.obj_product.deleteProduct(id).subscribe({
      next: (response: any) => {
        this.isLoading = false;
        if (response.result === 'success') {
          this.keranjangService.removeItem(id);
          this.alertButtons = [
            {
              text: 'OK',
              handler: () => {
                this.router.navigate(['/products']);
              }
            }
          ];
          this.tampilkanAlert('Informasi', 'Produk berhasil dihapus!');
        } else {
          this.alertButtons = ['OK'];
          this.tampilkanAlert('Error', response.message || 'Gagal menghapus produk.');
        }
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
        this.alertButtons = ['OK'];
        this.tampilkanAlert('Error', 'Gagal menghubungi server saat menghapus produk.');
      }
    });
  }

  tampilkanAlert(header: string, message: string) {
    this.alertHeader = header;
    this.alertMessage = message;
    this.cdr.detectChanges();
    const btnAlert = document.querySelector('#' + this.alertId) as HTMLElement;
    if (btnAlert) {
      btnAlert.click();
    }
  }
}
