import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { AnimationController } from '@ionic/angular';
import { interval, Subscription } from 'rxjs';
import { Products } from '../products';
import { Keranjang } from '../keranjang';
import { ProductCache } from '../product-cache';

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
    private productCache: ProductCache,
    private animationCtrl: AnimationController,
    private cdr: ChangeDetectorRef
  ) { }

  keywordSearch: string = "";
  productList: any[] = [];
  isLoading: boolean = false;

  // Mode offline & sinkronisasi otomatis
  isOffline: boolean = false;
  isSyncing: boolean = false;
  syncMessage: string = '';
  errorMessage: string = '';
  timerSubscription: Subscription | undefined;

  // Alert dialog
  alertId: string = 'btn-alert-products-' + new Date().getTime();
  alertHeader: string = '';
  alertMessage: string = '';
  alertButtons = ['OK'];


  // caching buat amount yg AKAN dimasukno ke cart
  stockInInventory: { [id: number]: number } = {}; // barang di inventory
  amounts: { [id_product: number]: number } = {};  // barang yg AKAN dimasukno cart
  cartAmounts: { [id: number]: number } = {};      // barang yg SUDAH di cart
  totalItemCart: number = 0;

  ngOnInit() {
    this.startSyncTimer();
  }

  // Timer cek sinkronisasi otomatis saat mode offline
  startSyncTimer() {
    if (!this.timerSubscription) {
      this.timerSubscription = interval(3000).subscribe(() => {
        if (this.isOffline && !this.isSyncing) {
          this.getAllProducts(true);
        }
      });
    }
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

  // Mengisi array dengan semua data (API + cache IndexedDB)
  getAllProducts(dariSinkronOtomatis: boolean = false) {
    this.isSyncing = true;
    if (!dariSinkronOtomatis) {
      this.isLoading = true;
      this.errorMessage = '';
      this.cdr.markForCheck();
    }

    this.objProduct.getProductList().subscribe({
      next: async (data) => {
        this.productList = data;
        this.isLoading = false;
        this.isOffline = false;
        this.errorMessage = '';

        // Simpan daftar produk terakhir ke IndexedDB
        try {
          await this.productCache.saveAllProducts(data);
        } catch (error) {
          console.error('Gagal menyimpan cache IndexedDB:', error);
        }

        if (dariSinkronOtomatis) {
          this.syncMessage = 'Koneksi kembali tersedia. Data produk berhasil disinkronkan otomatis.';
        } else {
          this.syncMessage = '';
        }

        this.loadStockInventory();
        await this.loadCartAmounts();
        this.isSyncing = false;
        this.cdr.detectChanges();
      },
      error: async (err) => {
        console.error(err);
        this.isLoading = false;
        this.syncMessage = '';
        await this.loadFromCache();
        this.isSyncing = false;
      }
    });
  }

  // Ambil daftar produk terakhir dari IndexedDB saat tidak ada koneksi internet
  async loadFromCache() {
    this.isOffline = true;
    try {
      const cachedProducts = await this.productCache.getAllProducts();
      if (cachedProducts.length > 0) {
        this.productList = cachedProducts;
        this.errorMessage = '';
        this.loadStockInventory();
        await this.loadCartAmounts();
      } else {
        this.productList = [];
        this.errorMessage = 'Tidak ada koneksi internet dan belum ada data produk di cache lokal.';
      }
    } catch (error) {
      console.error('Error fetching items:', error);
      this.errorMessage = 'Gagal mengambil data produk dari server maupun cache lokal.';
    }
    this.cdr.detectChanges();
  }

  // Pencarian
  searchProduct() {
    if (!this.keywordSearch || this.keywordSearch.trim() === '') {
      this.getAllProducts();
    } else {
      this.isLoading = true;
      this.errorMessage = '';
      this.cdr.markForCheck();

      this.objProduct.searchProduct(this.keywordSearch).subscribe({
        next: (data) => {
          this.isLoading = false;
          this.productList = data;
          this.loadStockInventory();
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error(err);
          this.isLoading = false;
          this.errorMessage = 'Gagal mencari produk. Periksa koneksi internet Anda.';
          this.cdr.detectChanges();
        }
      });
    }
  }

  // Hapus produk via API
  deleteProduct(id: number) {
    this.isLoading = true;
    this.cdr.markForCheck();

    this.objProduct.deleteProduct(id).subscribe({
      next: (response: any) => {
        this.isLoading = false;
        if (response.result === 'success') {
          this.keranjangService.removeItem(id);
          this.tampilkanAlert('Informasi', 'Produk berhasil dihapus!');
          this.refresh();
        } else {
          this.tampilkanAlert('Error', response.message || 'Gagal menghapus produk.');
        }
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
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