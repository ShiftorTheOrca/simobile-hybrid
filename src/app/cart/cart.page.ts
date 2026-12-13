import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AnimationController } from '@ionic/angular';
import { Keranjang, CartItem } from '../keranjang';
import { Transaksi } from '../transaksi';
import { Products } from '../products';
import { Observable, firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
  standalone: false,
})
export class CartPage implements OnInit {
  cart: CartItem[] = []; // barang yg SUDAH di cart
  idBaru: number = 0;
  isAlertOpen: boolean = false;
  alertButtons = ['OK'];
  productList: any[] = [];

  stockInInventory: { [id: number]: number } = {}; // barang di inventory

  cartLenght = 0;
  grandTotal: number = 0;

  constructor(
    public keranjangService: Keranjang,
    private transaksiService: Transaksi,
    private productService: Products,
    private router: Router,
    private animationCtrl: AnimationController,
    private cdr: ChangeDetectorRef
  ) { }

  async ngOnInit() {
    await this.loadData();
  }

  async ionViewWillEnter() {
    this.animateSummaryCard();
    await this.loadData();
  }

  async loadData() {
    await this.loadStock();
    await this.loadCart();
  }

  // Mengisi array dengan semua data
  getAllProducts() {
    this.productService.getProductList().subscribe(
      (data) => {
        this.productList = data;
        this.loadStockInventory();
        this.cdr.detectChanges();
      }
    );
  }

  // Mengisi stok barang yg ada di inventory
  async loadStockInventory() {
    this.productList.forEach(product => {
      this.stockInInventory[product.id_product] = product.stock;
    });
  }

  async calculateTotal() {
    this.grandTotal = 0;

    this.cart.forEach(product => {
      this.grandTotal += product.amount * product.price;
    });

    this.cdr.detectChanges();
  }


  isMaxStok(id_product: number, jumlah: number): boolean {
    // const stok = this.stockInInventory[id_product];
    // return stok !== undefined && jumlah >= stok;

    const productInCart = this.cart.find(product => product.id_product == id_product)
    if (productInCart) {
      if (productInCart?.amount >= this.stockInInventory[id_product]) {
        return true;
      }
    }
    return false
  }

  async loadStock() {
    const data = await firstValueFrom(this.productService.getProductList());
    this.productList = data;
    this.stockInInventory = {};
    data.forEach((p: any) => this.stockInInventory[p.id_product] = Number(p.stock));
  }

  async loadCart() {
    this.cart = await this.keranjangService.getAllItems();
    this.cartLenght = this.cart.length;
    await this.calculateTotal();
    this.cdr.markForCheck();
  }

  async hitungTotal(): Promise<number> {
    return this.keranjangService.hitungTotalCart();
  }

  async tambah(id_product: number) {
    await this.keranjangService.increaseNum(id_product, 1);
    await this.loadCart();
  }

  async kurang(id_product: number) {
    await this.keranjangService.decreaseNum(id_product, 1);
    await this.loadCart();
  }

  async hapus(id_product: number) {
    await this.keranjangService.removeItem(id_product);
    await this.loadCart();
  }

  async konfirmasi() {
    console.log('konfirmasi');
    await this.loadCart()
    if (this.cart.length > 0) {
      const result = await this.transaksiService.bayar();
      console.log(result);
      if (result != null) {
        this.idBaru = result;
        this.isAlertOpen = true;
        this.cdr.detectChanges();
        await this.loadCart();

      } else console.log('Error');
    }
  }

  onAlertDismiss() {
    this.isAlertOpen = false;
    if (this.idBaru) {
      this.router.navigate(['/transactions/detail', this.idBaru]);
    }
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
}
