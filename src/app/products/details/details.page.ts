import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AnimationController } from '@ionic/angular';
import { Products, Product } from '../../products';

@Component({
  selector: 'app-details',
  templateUrl: './details.page.html',
  styleUrls: ['./details.page.scss'],
  standalone: false,
})
export class DetailsPage implements OnInit {

  id: number = 0
  display_product: any;
  constructor(
    private route: ActivatedRoute,
    private obj_product: Products,
    private animationCtrl: AnimationController,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.id = params['id_product'];
      console.log(this.id);

      this.obj_product.getProductByID(this.id).subscribe((data) => {
        console.log(data);
        this.display_product = data.product;
        this.cdr.markForCheck();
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
}
