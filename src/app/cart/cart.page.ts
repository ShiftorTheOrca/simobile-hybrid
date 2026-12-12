import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AnimationController } from '@ionic/angular';
import { Keranjang } from '../keranjang';
import { Transaksi } from '../transaksi';
import { Products } from '../products';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
  standalone: false,
})
export class CartPage implements OnInit {
  idBaru: number = 0;
  isAlertOpen: boolean = false;
  alertButtons = ['OK'];

  constructor(
    public keranjangService: Keranjang,
    private transaksiService: Transaksi,
    private productService: Products,
    private router: Router,
    private animationCtrl: AnimationController
  ) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.animateSummaryCard();
  }

  animateSummaryCard() {
    const cardEl = document.querySelector('#cartSummaryCard') as HTMLElement;
    if (cardEl) {
      const animation = this.animationCtrl
        .create()
        .addElement(cardEl)
        .duration(400)
        .easing('ease-out')
        .keyframes([
          { offset: 0, opacity: '0', transform: 'translateY(20px)' },
          { offset: 1, opacity: '1', transform: 'translateY(0px)' }
        ]);
      animation.play();
    }
  }

  isMaxStok(id_product: number, jumlah: number): boolean {
    this.productService.getProductByID(id_product).subscribe(async (data) => {
      return data ? jumlah >= data.stock : false;
    });
    return false;
  }

  get cart() {
    return this.keranjangService.myCart.toArray();
  }

  async hitungSubtotal(item: any): Promise<number> {
    return this.keranjangService.hitungSubtotal(item);
  }

  async hitungTotal(): Promise<number> {
    return this.keranjangService.hitungTotalCart();
  }

  tambah(id_product: number) {
    this.keranjangService.tambahJumlah(id_product);
  }

  kurang(id_product: number) {
    this.keranjangService.kurangiJumlah(id_product);
  }

  hapus(id_product: number) {
    this.keranjangService.hapusItem(id_product);
  }

  async konfirmasi() {
    const isiCart = await this.keranjangService.getAllItems();
    if (isiCart.length > 0) {
      const result = await this.transaksiService.bayar();
      if (result != null) {
        this.idBaru = result;
        this.isAlertOpen = true;
      } else console.log('Error');
    }
  }

  onAlertDismiss() {
    this.isAlertOpen = false;
    if (this.idBaru) {
      this.router.navigate(['/transactions/detail', this.idBaru]);
    }
  }
}
