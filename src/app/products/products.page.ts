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
  productList: any[] = [];


  // caching buat amount yg AKAN dimasukno ke cart
  stockInInventory: { [id: number]: number } = {}; // barang di inventory
  amounts: { [id_product: number]: number } = {};  // barang yg AKAN dimasukno cart
  cartAmounts: { [id: number]: number } = {};      // barang yg SUDAH di cart
  totalItemCart: number = 0;

  // Populate array dari service
  ngOnInit() {
    this.refresh();
  }

  ionViewWillEnter() {
    if (this.keywordSearch && this.keywordSearch.trim() !== '') {
      this.searchProduct();
    } else {
      this.getAllProducts();
    }
  }

  refresh() {
    this.getAllProducts();
    this.loadCartAmounts();
  }

  // Mengisi array dengan semua data
  getAllProducts() {
    this.objProduct.getProductList().subscribe(
      (data) => {
        this.productList = data;
        this.cdr.detectChanges();
        this.loadStockInventory();
        this.loadCartAmounts();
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
          this.loadStockInventory();
          this.cdr.detectChanges();
        }
      );
    }
  }


  // ================ Jumlah data yang AKAN dimasukkan ke cart getter/setter ================

  // ambil jmlh item yg mau dimasukno ke cart (default 1)
  getAmount(id_product: number): number {
    if (!this.amounts[id_product] || this.amounts[id_product] < 1) {
      this.amounts[id_product] = 1;
    }
    return this.amounts[id_product];
  }

  // tambah jmlh item yg mau dimasukno ke cart di cache
  tambahAmount(p: any) {
    const stockInventory = this.stockInInventory[p.id_product];
    const current = this.getAmount(p.id_product);
    const inCart = this.cartAmounts[p.id_product]
    const buffer = stockInventory - inCart

    /* 
    console.log('Yang mau dimasukno cart: ' + current);
    console.log('Sisa stok di inventory: ' + stockInventory);
    console.log('MAKSIMAL yang bisa ditambahno: ' + buffer);
    console.log('Jadi, current (' + current + ') < buffer(' + buffer + ') = ' + (current < buffer));
    console.log(getAmount(p.id_product) >= stockInInventory[p.id_product]);
    */

    if (current < buffer) {
      this.amounts[p.id_product] = current + 1;
      // console.log('Sekarang yang mau dimasukno cart: ' + this.amounts[p.id_product]);
    } else this.amounts[p.id_product] = buffer;
  } // limit jadi sisa barang di inventory

  // kurangi jmlh item yg mau dimasukno ke cart di cache
  kurangAmount(p: any) {
    const current = this.getAmount(p.id_product);
    if (current > 1) {
      this.amounts[p.id_product] = current - 1;
    } else this.amounts[p.id_product] = 1;
  }

  // ================ ====================================================== ================



  // ================ ============== Handler button addToCart ============== ================

  async addToCart(p: any) {
    const qty = this.getAmount(p.id_product);
    if (qty > 0 && !this.isMaxCart(p)) {
      await this.keranjangService.addItem(p.id_product, p.name, p.sale_price, qty);
      this.amounts[p.id_product] = 1;
      // refresh 
      await this.loadCartAmounts();
      this.cdr.detectChanges();
    }
  }

  // ================ ====================================================== ================


  // ================ ==================== Data getter ===================== ================

  // Ambil data 1 barang YANG SUDAH ADA di cart
  async getJumlahDiCart(id_product: number): Promise<number> {
    return this.keranjangService.getJumlahDiCart(id_product);
  }

  // Ambil data semua YANG SUDAH ADA di cart
  async loadCartAmounts() {
    for (const p of this.productList) {
      this.cartAmounts[p.id_product] =
        await this.keranjangService.getJumlahDiCart(p.id_product);
    }
    this.loadTotalItemCart();
  }

  // Jumlah semua barang yg ada di cart
  loadTotalItemCart() {
    this.totalItemCart = 0;

    const id_in_cart = Object.keys(this.cartAmounts);
    for (var id_product of id_in_cart) {
      this.totalItemCart += this.cartAmounts[parseInt(id_product)]
    }
    this.cdr.markForCheck();
  }

  // Sisa stok = stok barang - barang di keranjang
  // = barang yg bisa DITAMBAHKAN ke keranjang
  async getSisaStok(p: any): Promise<number> {
    const diCart = await this.getJumlahDiCart(p.id_product);
    const sisa = p.stock - diCart;
    return sisa > 0 ? sisa : 0;
  }

  async loadStockInventory() {
    this.productList.forEach(product => {
      this.stockInInventory[product.id_product] = product.stock;
    });
  }

  isMaxCart(p: any): boolean {
    return p.stock <= 0 || this.cartAmounts[p.id_product] >= p.stock;
  }

  // ================ ====================================================== ================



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
}