import { Injectable } from '@angular/core';
import { Keranjang } from './keranjang';
import { Products } from './products';

// Library buat database & HTTP header API call
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';

// Claude
import { map } from 'rxjs/operators';

export interface Transaction {
    id_transaction: number;
    timestamp: string;
    total_price: number;
}

@Injectable({
    providedIn: 'root'
})
export class Transaksi {
    constructor(
        public productService: Products,
        public cartService: Keranjang,
        private http: HttpClient
    ) { }

    getProductList() {
        return this.productService.getProductList();
    }

    // API call 
    getTransactionList(): Observable<any> {
        return this.http.get("https://ubaya.fun/hybrid/160423030/simobile/getTransactionList.php");
    }

    getTransactionByID(id: number): Observable<any> {
        return this.http.get("https://ubaya.fun/hybrid/160423030/simobile/getTransactionID.php?id=" + id);
    }

    addTransaksi(t_tanggal: Date, t_total: number, t_items: any[]): Observable<any> {
        // Formatting timestamp database
        const timestamp =
            t_tanggal.getFullYear() + '-' +
            String(t_tanggal.getMonth() + 1).padStart(2, '0') + '-' +
            String(t_tanggal.getDate()).padStart(2, '0') + ' ' +
            String(t_tanggal.getHours()).padStart(2, '0') + ':' +
            String(t_tanggal.getMinutes()).padStart(2, '0') + ':' +
            String(t_tanggal.getSeconds()).padStart(2, '0');

        const itemsJson = JSON.stringify(t_items);

        // API call
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('timestamp', timestamp);
        body.set('total', t_total.toString());
        body.set('items', itemsJson);

        const urlEncodedData = body.toString();
        return this.http.post("https://ubaya.fun/hybrid/160423030/simobile/createTransaction.php", urlEncodedData, { headers });
    }

    async bayar() {
        let items: any[] = [];
        var totalBelanja = 0;

        var cart = this.cartService.myCart.toArray();
        (await cart).forEach((item) => {
            // Hitung total belanja
            totalBelanja += item.price * item.amount;

            // Simpan detail transaksi ke array
            items.push({
                id_product: item.id_product,
                harga: item.price,
                jumlah: item.amount
            });
        });

        this.addTransaksi(new Date(), totalBelanja, items).subscribe(response => {
            this.cartService.empty();
            if (response.result == 'success') {
                const id_baru = response.last_id;
                console.log(id_baru);

                return id_baru;
            } else {
                return null
            }
        });
    }

    totalTransaksiToday() {
        // Formatting timestamp database
        const currentDate = new Date();
        const timestamp =
            currentDate.getFullYear() + '-' +
            String(currentDate.getMonth() + 1).padStart(2, '0') + '-' +
            String(currentDate.getDate()).padStart(2, '0');

        // API call
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('timestamp', timestamp);

        const urlEncodedData = body.toString();
        const result = this.http.post<any>("https://ubaya.fun/hybrid/160423030/simobile/getTransactionCountDate.php", urlEncodedData, { headers });
        return result.pipe(map(res => Number(res?.total ?? 0)));
    }

    produkTerlaris() { // kalo pakai DB tinggal group by, ini mbuat list produk baru lagi, cek item dalam tiap transaksi, terus update list produk(push / update qty)
        // API call
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        const urlEncodedData = body.toString();
        const result = this.http.post<any>("https://ubaya.fun/hybrid/160423030/simobile/getMostBoughtProduct.php", urlEncodedData, { headers });
        
        return result.pipe(map(res => (res && res.name) ? res : null))
        // return terlaris; //dalam bentuk {id,nama,jumlah}
    }
}
