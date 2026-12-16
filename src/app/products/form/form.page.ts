import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AnimationController } from '@ionic/angular';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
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

  // Camera Handling
  base64: any = '';
  imageType: string = 'URL';
  cameraPreviewUrl: string = '';

  // Pesan error validasi
  errorName: string = '';
  errorPurchasePrice: string = '';
  errorSalePrice: string = '';
  errorStock: string = '';

  // Loading & Pop-up dialog
  isLoading: boolean = false;
  isAlertOpen: boolean = false;
  errorMessage: string = '';
  alertErrorId: string = 'btn-error-' + new Date().getTime();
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
        this.isLoading = true;
        this.cdr.markForCheck();

        // Cari produk berdasarkan ID, lalu load data ke dalam form edit
        this.objProduct.getProductByID(this.id_product).subscribe({
          next: (data) => {
            this.isLoading = false;
            const product_data = data.product;
            this.name = product_data.name;
            this.category = product_data.id_category;
            this.purchase_price = product_data.purchase_price;
            this.sale_price = product_data.sale_price;
            this.stock = product_data.stock;
            this.description = product_data.description;

            // Jika foto berasal dari hasil upload kamera server, tampilkan di mode Camera
            if (product_data.url && product_data.url.indexOf('/simobile/images/') !== -1) {
              this.imageType = 'Camera';
              this.cameraPreviewUrl = product_data.url;
              this.url = '';
            } else {
              this.imageType = 'URL';
              this.url = product_data.url;
              this.cameraPreviewUrl = '';
            }
            this.cdr.detectChanges();
          },
          error: (err) => {
            console.error(err);
            this.isLoading = false;
            this.tampilkanError('Gagal mengambil data produk dari server.');
          }
        });
      }
    });
  }

  // ambil foto dari kamera (async krn menunggu aksi user)
  async captureImage() {
    // cek status izin kamera sebelum membuka kamera
    try {
      // minta izin kamera dari perangkat/browser
      const izin = await Camera.checkPermissions();

      // jika izin kamera sblmnya sudah ditolak, tampilkan pesan error dan hentikan proses
      if (izin.camera === 'denied') {
        this.tampilkanError('Izin akses kamera ditolak. Silakan aktifkan izin kamera di perangkat/browser Anda.');
        return; // stop agar kamera tidak dibuka
      }
    } catch { } // abaikan error (tetap lanjut buka kamera)

    // buka kamera dan ambil foto
    try {
      const image = await Camera.getPhoto({
        quality: 50,
        resultType: CameraResultType.Base64,
        source: CameraSource.Camera,
      });

      this.base64 = 'data:image/png;base64,' + image.base64String;
      // langsung update preview foto
      this.cdr.markForCheck();

    } catch (error) {
      console.error(error);
      this.tampilkanError('Gagal mengakses kamera atau pengambilan foto dibatalkan. Pastikan izin kamera sudah diaktifkan.');
    }
  }

  // Fungsi validasi saat user mengetik
  checkName() {
    if (!this.name || this.name.trim() === '') {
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
    if (this.stock === null || this.stock === undefined) {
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

    const defaultPlaceholder = 'https://ionicframework.com/docs/img/demos/card-media.png';

    // Jika sumber foto adalah Camera, upload foto dulu ke server
    if (this.imageType === 'Camera') {
      // Jika belum mengambil foto baru: pakai foto lama (saat edit) atau placeholder default
      if (!this.base64) {
        const fotoCamera = (this.cameraPreviewUrl !== '') ? this.cameraPreviewUrl : defaultPlaceholder;
        this.simpanDataProduk(fotoCamera);
        return;
      }

      const uploadedUrl = 'https://ubaya.fun/hybrid/160423030/simobile/images/' + this.name + '.png?t=' + new Date().getTime();
      this.isLoading = true;
      this.cdr.markForCheck();

      this.objProduct.uploadImage(this.name, this.base64).subscribe({
        next: (response: any) => {
          if (response.result === 'success') {
            this.simpanDataProduk(uploadedUrl);
          } else {
            this.isLoading = false;
            this.tampilkanError(response.error || 'Gagal upload foto produk.');
          }
        },
        error: (err) => {
          console.error(err);
          this.isLoading = false;
          this.tampilkanError('Gagal menghubungi server saat upload foto.');
        }
      });
      return;
    }

    // Jika URL foto kosong, gunakan gambar placeholder default
    const fotoUrl = (this.url && this.url.trim() !== '') ? this.url.trim() : defaultPlaceholder;

    this.simpanDataProduk(fotoUrl);
  }

  simpanDataProduk(fotoUrl: string) {
    this.isLoading = true;
    this.cdr.markForCheck();

    // Simpan ke service (edit atau tambah)
    if (this.isEdit && this.id_product !== 0) {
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
        next: (res: any) => this.handleSaveResponse(res),
        error: (err) => this.handleSaveError(err),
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
        next: (res: any) => this.handleSaveResponse(res),
        error: (err) => this.handleSaveError(err),
      });
    }
  }

  handleSaveResponse(res: any) {
    this.isLoading = false;
    if (res.result === 'success') {
      this.isAlertOpen = true;
      this.cdr.detectChanges();
    } else {
      this.tampilkanError(res.message || (this.isEdit ? 'Gagal ubah data.' : 'Gagal tambah data.'));
    }
  }

  handleSaveError(err: any) {
    console.error(err);
    this.isLoading = false;
    this.tampilkanError('Gagal menghubungi server saat menyimpan data produk.');
  }

  tampilkanError(pesan: string) {
    this.errorMessage = pesan;
    this.cdr.detectChanges();
    const btnError = document.querySelector('#' + this.alertErrorId) as HTMLElement;
    if (btnError) {
      btnError.click();
    }
  }

  onAlertDismiss() {
    this.isAlertOpen = false;
    this.router.navigate(['/products']);
  }
}
