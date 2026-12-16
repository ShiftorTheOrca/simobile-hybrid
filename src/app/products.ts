import { Injectable } from '@angular/core';

// Library buat database & HTTP header API call
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';

export interface Product {
    id_product: number;
    name: string;
    id_category: number;
    description: string;
    purchase_price: number;
    sale_price: number;
    stock: number;
    url: string;
}

@Injectable({
    providedIn: 'root'
})
export class Products {
    constructor(private http: HttpClient) { }

    // API call 
    getProductList(): Observable<any> {
        return this.http.get("https://ubaya.fun/hybrid/160423030/simobile/getProducts.php");
    }

    getProductByID(id: number): Observable<any> {
        return this.http.get("https://ubaya.fun/hybrid/160423030/simobile/getProductID.php?id=" + id);
    }

    searchProduct(name: string): Observable<any> {
        return this.http.get("https://ubaya.fun/hybrid/160423030/simobile/searchProducts.php?name=" + name);
    }

    addProduct(
        p_name: string, p_category: number, p_description: string,
        p_buy: number, p_price: number, p_stock: number, p_url: string
    ) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('name', p_name);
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

    editProduct(
        p_name: string, p_category: number, p_description: string,
        p_buy: number, p_price: number, p_stock: number, p_url: string,
        p_id: number
    ) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('name', p_name);
        body.set('id_category', p_category.toString());
        body.set('description', p_description);
        body.set('purchase_price', p_buy.toString());
        body.set('sale_price', p_price.toString());
        body.set('stock', p_stock.toString());
        body.set('url', p_url);
        body.set('id_product', p_id.toString());

        const urlEncodedData = body.toString();
        return this.http.post(
            "https://ubaya.fun/hybrid/160423030/simobile/updateProduct.php", urlEncodedData, { headers });
    }

    deleteProduct(p_id: number) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('id_product', p_id.toString());

        const urlEncodedData = body.toString();
        return this.http.post(
            "https://ubaya.fun/hybrid/160423030/simobile/deleteProduct.php", urlEncodedData, { headers });
    }

    uploadImage(p_name: string, p_base64: string) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('name', p_name);
        body.set('base64', p_base64);

        const urlEncodedData = body.toString();
        return this.http.post(
            "https://ubaya.fun/hybrid/160423030/simobile/upload_image.php", urlEncodedData, { headers });
    }

    kurangiStok(p_id: number, jumlah: number) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('id_product', p_id.toString());
        body.set('jumlah', jumlah.toString());
        body.set('operand', '-');

        const urlEncodedData = body.toString();
        return this.http.post(
            "https://ubaya.fun/hybrid/160423030/simobile/updateStockProduct.php", urlEncodedData, { headers });

    }

    tambahStok(p_id: number, jumlah: number) {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('id_product', p_id.toString());
        body.set('jumlah', jumlah.toString());
        body.set('operand', '+');

        const urlEncodedData = body.toString();
        return this.http.post(
            "https://ubaya.fun/hybrid/160423030/simobile/updateStockProduct.php", urlEncodedData, { headers });
    }

}
