import { Injectable } from '@angular/core';
import { Keranjang } from './keranjang';
import { Products } from './products';

// Library buat database & HTTP header API call
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})
export class Transaksi {
    constructor(
        public productService: Products,
        public cartService: Keranjang,
        private http: HttpClient
    ) { }

    get cart() {
        return this.cartService.cart;
    }

    getProductList() {
        return this.productService.getProductList();
    }

    // API call 
    getTransactionList(): Observable<any> {
        return this.http.get("https://ubaya.fun/hybrid/160423030/simobile/getTransactions.php");
    }

    getTransactionByID(id: number): Observable<any> {
        return this.http.get("https://ubaya.fun/hybrid/160423030/simobile/getTransactionID.php?id=" + id);
    }

    addTransaksi(t_tanggal: Date, t_items: any[], p_total: number) {
        this.transaksi.push({
            id_transaksi: p_id,
            tanggal: p_tanggal,
            items: p_items,
            total: p_total
        });


        // Formatting timestamp database
        const timestamp =
            t_tanggal.getFullYear() + '-' +
            String(t_tanggal.getMonth() + 1).padStart(2, '0') + '-' +
            String(t_tanggal.getDate()).padStart(2, '0') + ' ' +
            String(t_tanggal.getHours()).padStart(2, '0') + ':' +
            String(t_tanggal.getMinutes()).padStart(2, '0') + ':' +
            String(t_tanggal.getSeconds()).padStart(2, '0');


        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('name', timestamp;
        body.set('id_category', p_category.toString());
        body.set('description', p_description);
        body.set('purchase_price', p_buy.toString());
        body.set('sale_price', p_price.toString());
        body.set('stock', p_stock.toString());
        body.set('url', p_url);

        const urlEncodedData = body.toString();
        return this.http.post(
            "https://ubaya.fun/hybrid/160423030/simobile/createProduct.php", urlEncodedData, { headers });
    }


    getRiwayat() {
        return this.transaksi.slice().sort((a, b) => new Date(b.tanggal).getTime() - new Date(a.tanggal).getTime());
    }

    bayar() {
        let cart = this.cartService.cart;
        let items = [];
        for (let i = 0; i < cart.length; i++) {
            items.push({
                id_product: cart[i].id_product,
                name: cart[i].name,
                harga: cart[i].harga,
                jumlah: cart[i].jumlah
            });
        }
        let id_baru = "" + (this.transaksi.length + 1);
        this.addTransaksi(
            id_baru,
            new Date(),
            items,
            this.cartService.hitungTotalCart()
        );
        this.cartService.empty();
        return id_baru;
    }
    
    totalTransaksiToday() {
        let currentDate = new Date();
        let totalTransaksi = 0;
        for (let i = 0; i < this.transaksi.length; i++) {
            let tDate = new Date(this.transaksi[i].tanggal);
            if (currentDate.getDate() == tDate.getDate()
                && currentDate.getMonth() == tDate.getMonth()
                && currentDate.getFullYear() == tDate.getFullYear()
            ) {
                totalTransaksi++;
            }
        }
        return totalTransaksi;
    }

    produkTerlaris() { // kalo pakai DB tinggal group by, ini mbuat list produk baru lagi, cek item dalam tiap transaksi, terus update list produk(push / update qty)
        let penjualan: { id_product: string, name: string, jumlah: number }[] = [];
        for (let i = 0; i < this.transaksi.length; i++) {
            for (let j = 0; j < this.transaksi[i].items.length; j++) {
                let item = this.transaksi[i].items[j];
                let ketemu = false;

                for (let k = 0; k < penjualan.length; k++) {
                    if (penjualan[k].id_product == item.id_product) {
                        penjualan[k].jumlah += item.jumlah;
                        ketemu = true;
                    }
                }

                if (!ketemu) {
                    penjualan.push({
                        id_product: item.id_product,
                        name: item.name,
                        jumlah: item.jumlah
                    });
                }
            }
        }

        let terlaris = penjualan[0]; // langsung set di produk 0 biar langsung cek [1]
        for (let i = 1; i < penjualan.length; i++) {
            if (penjualan[i].jumlah > terlaris.jumlah) {
                terlaris = penjualan[i];
            }
        }

        return terlaris; //dalam bentuk {id,nama,jumlah}
    }
}
