import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { AnimationController } from '@ionic/angular';
import { Products } from '../products';
import { Keranjang } from '../keranjang';

@Component({
  selector: 'app-products',
  templateUrl: './products.page.html',
  styleUrls: ['./products.page.scss'],
  standalone: false,
})
export class ProductsPage implements OnInit {

  constructor(
    private objProduct: Products,
    public keranjangService: Keranjang,
    private animationCtrl: AnimationController,
    private cdr: ChangeDetectorRef
  ) { }

  keywordSearch: string = "";
  // ternyata nde bawah iki caching buat amount yg mau dimasukno ke cart
  amounts: { [id_product: number]: number } = {}; // what the fak is this
  productList: any[] = [];

  cartAmounts: { [id: number]: number } = {}; // caching mirip pny Nelson
  sisaStok: { [id: number]: number } = {};
  totalItemCart: number = 0;

  // Populate array dari service
  ngOnInit() {
    this.getAllProducts();
    this.updateTotalItemCart();
  }

  // Mengisi array dengan semua data
  getAllProducts() {
    this.objProduct.getProductList().subscribe(
      (data) => {
        this.productList = data;
        this.cdr.detectChanges();
      }
    );
  }

  // Pencarian
  searchProduct() {
    if (!this.keywordSearch || this.keywordSearch.trim() === '') {
      this.getAllProducts();
    } else {
      this.objProduct.searchProduct(this.keywordSearch).subscribe(
        (data) => {
          this.productList = data;
          this.cdr.detectChanges();
        }
      );
    }
  }

  // Dipanggil otomatis setelah halaman produk tampil di layar
  ionViewDidEnter() {
    this.animateFab();
  }

  // animasi bounce/pop-up tombol FAB Tambah Produk
  animateFab() {
    const fabElement = document.querySelector('#fabAdd') as HTMLElement;

    if (fabElement) {
      const animation = this.animationCtrl
        .create()                                     // membuat instance animasi baru
        .addElement(fabElement)                       // elemen FAB sebagai target animasi
        .duration(600)                                // durasi animasi (ms)
        .easing('ease-out')                           // kurva transisi melambat secara natural
        .keyframes([
          { offset: 0, transform: 'scale(0)' },       // titik awal (0%): ukuran 0 (tidak tampak)
          { offset: 0.7, transform: 'scale(1.15)' },  // titik 70%: membal melebihi ukuran normal (115%)
          { offset: 1, transform: 'scale(1)' },       // titik akhir (100%): kembali jadi ukuran normal (100%)
        ]);

      animation.play();
    }
  }

  // ambil jmlh item yg mau dimasukno ke cart (default 1)
  getAmount(id_product: number): number {
    if (!this.amounts[id_product] || this.amounts[id_product] < 1) {
      this.amounts[id_product] = 1;
    }
    return this.amounts[id_product];
  }

  // tambah jmlh item yg mau dimasukno ke cart di cache
  async tambahAmount(p: any) {
    const sisa = await this.getSisaStok(p);
    const current = this.getAmount(p.id_product);
    if (current < sisa) {
      this.amounts[p.id_product] = current + 1;
    }
  }

  // kurangi jmlh item yg mau dimasukno ke cart di cache
  kurangAmount(p: any) {
    const current = this.getAmount(p.id_product);
    if (current > 1) {
      this.amounts[p.id_product] = current - 1;
    }
  }

  async getJumlahDiCart(id_product: number): Promise<number> {
    return this.keranjangService.getJumlahDiCart(id_product);
    // return 0;
  }

  // async getJumlahDataCart() {
  //   this.cart.forEach(element => {
  //     this.cartAmounts[element.id_product] = element.amount;
  //   });
  // }

  // Ambil data YANG SUDAH ADA di cart
  async loadCartAmounts() {
    for (const p of this.productList) {
      this.cartAmounts[p.id_product] =
        await this.keranjangService.getJumlahDiCart(p.id_product);
    }
  }

  async loadSisaStok() {
    for (const p of this.productList) {
      this.sisaStok[p.id_product] =
        await this.getSisaStok(p);
    }
  }

  // Sisa stok = stok barang - barang di keranjang
  async getSisaStok(p: any): Promise<number> {
    const diCart = await this.getJumlahDiCart(p.id_product);
    const sisa = p.stock - diCart;
    return sisa > 0 ? sisa : 0;
  }

  isMaxCart(p: any): boolean {
    return p.stock <= 0 || this.cartAmounts[p.id_product] >= p.stock;
  }

  addToCart(p: any) {
    const qty = this.getAmount(p.id_product);
    if (qty > 0 && !this.isMaxCart(p)) {
      this.keranjangService.AddCart(p.id_product, p.name, p.sale_price, qty);
      this.amounts[p.id_product] = 1;
    }
  }

  // async totalItemCart(): Promise<number> {
  //   return this.keranjangService.hitungJumlahItem();
  // }

  async updateTotalItemCart() {
    const items = await this.keranjangService.getAllItems();

    this.totalItemCart = 0;
    items.forEach((data) => {
      this.totalItemCart += data.amount;
    });
  }

}
