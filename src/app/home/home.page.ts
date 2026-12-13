import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Products } from '../products';
import { firstValueFrom } from 'rxjs';
import { Transaksi } from '../transaksi';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  constructor(private productService: Products, private transaksiService: Transaksi, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
  }

  totalProduk: number = 0;
  totalTransaksiToday: number = 0;
  namaProdukTerlaris: string = '-';

  ionViewWillEnter() {
    this.loadData();
  }

  async loadData() {
    try {
      const produk = await firstValueFrom(this.productService.getProductList());
      this.totalProduk = produk.length;
    } catch (e) { console.error('Gagal memuat produk', e); }

    try {
      this.totalTransaksiToday = await firstValueFrom(this.transaksiService.totalTransaksiToday());
    } catch (e) { console.error('Gagal memuat transaksi hari ini', e); }

    try {
      const terlaris = await firstValueFrom(this.transaksiService.produkTerlaris());
      this.namaProdukTerlaris = terlaris ? terlaris.name : '-';
    } catch (e) { console.error('Gagal memuat produk terlaris', e); }

    this.cdr.detectChanges();
  }
}
