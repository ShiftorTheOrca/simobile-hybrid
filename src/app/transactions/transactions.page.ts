import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AnimationController } from '@ionic/angular';
import { Transaksi } from '../transaksi';
import { Keranjang } from '../keranjang';

@Component({
  selector: 'app-transactions',
  templateUrl: './transactions.page.html',
  styleUrls: ['./transactions.page.scss'],
  standalone: false,
})
export class TransactionsPage implements OnInit {
  daftarTransaksi: any[] = [];
  jumlahTransaksi: number = 0;
  totalItemCart: number = 0;

  constructor(
    public transaksiService: Transaksi,
    public keranjangService: Keranjang,
    private animationCtrl: AnimationController,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.muatTransaksi();
    this.updateTotalItemCart();
  }

  ionViewWillEnter() {
    this.muatTransaksi();
    this.updateTotalItemCart();
    this.animateList();
  }

  animateList() {
    const listEl = document.querySelector('#transactionList') as HTMLElement;
    if (listEl) {
      const animation = this.animationCtrl
        .create()
        .addElement(listEl)
        .duration(400)
        .easing('ease-out')
        .keyframes([
          { offset: 0, opacity: '0', transform: 'translateY(20px)' },
          { offset: 1, opacity: '1', transform: 'translateY(0px)' }
        ]);
      animation.play();
    }
  }

  muatTransaksi() {
    this.transaksiService.getTransactionList().subscribe((data) => {
      this.daftarTransaksi = data;
      this.jumlahTransaksi = this.daftarTransaksi.length;
      this.cdr.detectChanges();
      this.animateList();
    })
    // return this.transaksi.slice().sort((a, b) => new Date(b.tanggal).getTime() - new Date(a.tanggal).getTime());
  }

  async updateTotalItemCart() {
    const items = await this.keranjangService.getAllItems();

    this.totalItemCart = 0;
    items.forEach((data) => {
      this.totalItemCart += data.amount;
    });
    this.cdr.markForCheck();
  }

  // async totalItemCart(): Promise<number> {
  //   return this.keranjangService.hitungJumlahItem();
  // }
}
