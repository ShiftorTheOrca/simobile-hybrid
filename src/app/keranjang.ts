import { Injectable } from '@angular/core';
import { Products, Product } from './products';
import { Observable } from 'rxjs';
import { Dexie } from 'dexie';

export interface CartItem {
    id_product: number;
    name: string;
    price: number;
    amount: number;
}

@Injectable({
    providedIn: 'root'
})
export class Keranjang extends Dexie {
    myCart: Dexie.Table<CartItem, number>;

    constructor(public productService: Products) {
        // , private productObject: Product
        super('CartDatabase');
        this.version(1).stores({
            myCart: 'id_product, name',
        });
        this.myCart = this.table('myCart');
    }

    // ganti jadi IndexedDB, integrasikno sendiri sama transaksi & produk



    // get products() {
    //     // return this.productService.products;
    //     return this.productService.getProductList(); // versi kalo pake API, ga jalan
    // }

    // // Template Produk yg dipilih (object penampung)
    // selectedProduct = this.productObject;

    // // Isi objek penampung (berdsrkan data dri DB)
    // loadSelectedProduct(dataSubscribed: Product) {
    //     this.selectedProduct.id_product = dataSubscribed.id_product;
    //     this.selectedProduct.name = dataSubscribed.name;
    //     this.selectedProduct.id_category = dataSubscribed.id_category;
    //     this.selectedProduct.description = dataSubscribed.description;
    //     this.selectedProduct.purchase_price = dataSubscribed.purchase_price;
    //     this.selectedProduct.sale_price = dataSubscribed.sale_price;
    //     this.selectedProduct.stock = dataSubscribed.stock;
    //     this.selectedProduct.url = dataSubscribed.url;
    // }


    async addItem(id_product: number, name: string, price: number, qty: number): Promise<void> {
        // Cek stock barang dulu
        this.productService.getProductByID(id_product).subscribe(async (data) => {
            // Load data ke objek penampung (this.selectedProduct) & ambil data dari cart
            const maxStock = data.stock;
            const selectedCartItem = await this.myCart
                .where('id_product')
                .equals(id_product)
                .first();

            // Kalau barang sudah ada, update stock cart. Kalau blm, insert ke cart. 
            if (selectedCartItem) {
                // Kalau melebihi jumlah, limit ke maksimal (ini if-else)
                // (kalau (jmlh di cart + jmlh tambah baru) <= maxStock, aman. Kalau kelebihan, limit ke stok yg tersedia)
                const qty_save = (selectedCartItem.amount + qty) <= maxStock
                    ? qty
                    : maxStock - selectedCartItem.amount;
                await this.increaseNum(selectedCartItem.id_product, qty_save);

            } else {
                // Kalau melebihi jumlah, limit ke maksimal (ini juga if-else)
                const qty_save = qty <= maxStock ? qty : maxStock
                await this.myCart.add({
                    id_product: id_product,
                    name: name,
                    price: price,
                    amount: qty_save
                });
            }
        });
    }

    async removeItem(id_product: number): Promise<void> {
        await this.myCart.delete(id_product);
    }

    async getAllItems() {
        return this.myCart.toArray();
    }

    async increaseNum(id_product: number, amount: number): Promise<void> {
        // Get the item from the database
        const item = await this.myCart.get(id_product);

        // If the item exists, increase the 'num' property by 1
        if (item) {
            item.amount += amount;

            // Update the item in the database
            await this.myCart.update(id_product, { amount: item.amount });
        }
    }

    async decreaseNum(id_product: number, amount: number): Promise<void> {
        // Get the item from the database
        const item = await this.myCart.get(id_product);

        // If the item exists, decrease the 'num' property by 1
        if (item) {
            item.amount -= amount;
            // If the item's 'num' property is 1, remove the item
            if (item.amount <= 0) {
                this.removeItem(id_product);
            } else {
                // Update the item in the database
                await this.myCart.update(id_product, { amount: item.amount });
            }
        }
    }

    AddCart(p_id: number, p_name: string, p_price: number, qty: number) {
        this.addItem(p_id, p_name, p_price, qty);
    }

    async getJumlahDiCart(id_product: number): Promise<number> {
        const selectedCartItem = await this.myCart
            .where('id_product')
            .equals(id_product)
            .first();

        // if (ketemu), return item amount; else 0
        return selectedCartItem ? selectedCartItem.amount : 0;
    }

    tambahJumlah(p_id: number) {
        this.increaseNum(p_id, 1);
    }

    kurangiJumlah(p_id: number) {
        this.decreaseNum(p_id, 1);
    }

    hapusItem(p_id: number) {
        this.removeItem(p_id);
    }

    async empty() { //kalo transaksi jalan ini buat ngosongin cart sekalian ngurangi stok
        var cart = this.myCart.toArray();
        (await cart).forEach((item) => {
            this.productService.kurangiStok(item.id_product, item.amount)
        });
        await this.myCart.clear();
    }

    async hitungSubtotal(item: { harga: number, jumlah: number }) {
        return item.harga * item.jumlah;
    }

    async hitungJumlahItem() {
        let jumlah = 0;
        var cart = this.myCart.toArray();
        (await cart).forEach((item) => {
            jumlah += item.amount;
        });

        return jumlah;
    }

    async hitungTotalCart() { //ngitung total dalem cart pake metode zaman purba
        let total = 0;
        var cart = this.myCart.toArray();
        (await cart).forEach((item) => {
            total += item.amount * item.price;
        });
        return total;
    }
}
