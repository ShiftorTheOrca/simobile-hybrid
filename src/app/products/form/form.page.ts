import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AnimationController } from '@ionic/angular';
import { Products } from '../../products';

@Component({
  selector: 'app-form',
  templateUrl: './form.page.html',
  styleUrls: ['./form.page.scss'],
  standalone: false,
})
export class FormPage implements OnInit {
  isEdit: boolean = false;
  id_product: number = 0;

  // Data input form
  name: string = '';
  category: number = 13;
  purchase_price: number | null = null;
  sale_price: number | null = null;
  stock: number | null = null;
  description: string = '';
  url: string = '';

  // Pesan error validasi
  errorName: string = '';
  errorPurchasePrice: string = '';
  errorSalePrice: string = '';
  errorStock: string = '';

  // Pop-up dialog
  isAlertOpen: boolean = false;
  isAlertErrorOpen: boolean = false;
  alertButtons = ['OK'];

  // Kategori produk
  categories = [
    { id: 1, name: 'Makanan Segar' },
    { id: 2, name: 'Makanan Olahan dan Kemasan' },
    { id: 3, name: 'Minuman' },
    { id: 4, name: 'Barang Rumah Tangga' },
    { id: 5, name: 'Pakaian dan Perlengkapan Pribadi' },
    { id: 6, name: 'Peralatan Elektronik dan Barang-Barang Rumah Tangga' },
    { id: 7, name: 'Perlengkapan Bayi dan Anak-Anak' },
    { id: 8, name: 'Alat Tulis dan Perlengkapan Kantor' },
    { id: 9, name: 'Kecantikan dan Perawatan Pribadi' },
    { id: 10, name: 'Obat-Obatan dan Produk Kesehatan' },
    { id: 11, name: 'Hewan Peliharaan' },
    { id: 12, name: 'Produk Organik dan Kesehatan' },
    { id: 13, name: 'Lain-lain' },
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private objProduct: Products,
    private animationCtrl: AnimationController,
    private cdr: ChangeDetectorRef
  ) { }

  ionViewWillEnter() {
    this.animatePageSlide();
  }

  animatePageSlide() {
    const headerEl = document.querySelector('app-form ion-header') as HTMLElement;
    const contentEl = document.querySelector('app-form ion-content') as HTMLElement;

    if (headerEl && contentEl) {
      const animation = this.animationCtrl
        .create()                                                  // membuat instance animasi baru
        .addElement([headerEl, contentEl])                         // elemen header dan konten bergerak bersamaan
        .duration(250)                                             // durasi animasi (ms)
        .easing('ease-out')                                        // kurva transisi animasi (cepat di awal, melambat halus di akhir)
        .fromTo('transform', 'translateX(100%)', 'translateX(0%)') // geser posisi dari kanan luar layar (100%) ke posisi normal (0%)
        .fromTo('opacity', '0', '1');                              // mengubah transparansi dari tidak terlihat (0) menjadi penuh (1)

      animation.play();
    }
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.id_product = params['id_product'];

      // Jika ada id_product di URL (berubah dari default 0), berarti mode edit
      if (this.id_product) {
        this.isEdit = true;

        // Cari produk berdasarkan ID, lalu load data dalam form edit
        this.objProduct.getProductByID(this.id_product).subscribe((data) => {
          const product_data = data.product;
          this.name = product_data.name;
          this.category = product_data.id_category;
          this.purchase_price = product_data.purchase_price;
          this.sale_price = product_data.sale_price;
          this.stock = product_data.stock;
          this.description = product_data.description;
          this.url = product_data.url;
          console.log(data.product)
          console.log(product_data.category, typeof product_data.category)
          this.cdr.detectChanges();
        });

        console.log("Category: " + this.category);
      }
    });
  }

  // Fungsi validasi saat user mengetik
  checkName() {
    if (!this.name || this.name.trim() == '') {
      this.errorName = 'Nama produk wajib diisi.';
    } else {
      this.errorName = '';
    }
  }

  checkPurchasePrice() {
    if (!this.purchase_price) {
      this.errorPurchasePrice = 'Harga beli wajib diisi.';
    } else if (this.purchase_price <= 0) {
      this.errorPurchasePrice = 'Harga beli harus lebih dari 0.';
    } else {
      this.errorPurchasePrice = '';
    }
  }

  checkSalePrice() {
    if (!this.sale_price) {
      this.errorSalePrice = 'Harga jual wajib diisi.';
    } else if (this.sale_price <= 0) {
      this.errorSalePrice = 'Harga jual harus lebih dari 0.';
    } else {
      this.errorSalePrice = '';
    }
  }

  checkStock() {
    if (this.stock == null || this.stock == undefined) {
      this.errorStock = 'Stok produk wajib diisi.';
    } else if (this.stock < 0) {
      this.errorStock = 'Stok tidak boleh negatif.';
    } else {
      this.errorStock = '';
    }
  }

  saveProduct() {
    // Jalankan semua validasi saat tombol ditekan
    this.checkName();
    this.checkPurchasePrice();
    this.checkSalePrice();
    this.checkStock();

    // Jika masih ada error, jangan lanjut simpan
    if (this.errorName || this.errorPurchasePrice || this.errorSalePrice || this.errorStock) {
      return;
    }

    // Jika URL foto kosong, gunakan gambar placeholder default
    const fotoUrl = (this.url && this.url.trim() !== '')
      ? this.url.trim()
      : 'https://katalog.nurasouvenir.com/assets/images/product-placeholder.png';

    console.log(this.category);
    console.log(typeof this.category);

    // Simpan ke service
    if (this.isEdit && this.id_product != 0) {
      this.objProduct.editProduct(
        this.name,
        this.category,
        this.description,
        this.purchase_price!,
        this.sale_price!,
        this.stock!,
        fotoUrl,
        this.id_product
      ).subscribe({
        next: (res: any) => {
          console.log(res);
          if (res.result === 'success') {
            this.isAlertOpen = true;
            this.cdr.detectChanges();
          } else {
            this.isAlertErrorOpen = true
            this.cdr.detectChanges();
          }
        },
        error: (err) => console.error(err),
      });
    } else {
      this.objProduct.addProduct(
        this.name,
        this.category,
        this.description,
        this.purchase_price!,
        this.sale_price!,
        this.stock!,
        fotoUrl
      ).subscribe({
        next: (res: any) => {
          console.log(res);
          if (res.result === 'success') {
            this.isAlertOpen = true;
            this.cdr.detectChanges();
          } else {
            this.isAlertErrorOpen = true
            this.cdr.detectChanges();
          }
        },
        error: (err) => console.error(err),
      });
    }
  }

  onAlertDismiss() {
    this.isAlertOpen = false;
    this.router.navigate(['/products']);
  }
}
