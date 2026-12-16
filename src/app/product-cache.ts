import { Service } from '@angular/core';
import Dexie from 'dexie';
import { Product } from './products';

@Service()
export class ProductCache extends Dexie {
  productStore: Dexie.Table<Product, number>;

  constructor() {
    super('ProductCacheDatabase');
    this.version(1).stores({
      productStore: 'id_product, name',
    });
    this.productStore = this.table('productStore');
  }

  // Simpan seluruh daftar produk terakhir ke IndexedDB
  async saveAllProducts(products: Product[]): Promise<void> {
    const oldItems = await this.productStore.toArray();
    for (let i = 0; i < oldItems.length; i++) {
      await this.productStore.delete(oldItems[i].id_product);
    }

    for (let i = 0; i < products.length; i++) {
      const p = products[i];
      const existingItem = await this.productStore.where('id_product').equals(p.id_product).first();
      if (existingItem) {
        await this.productStore.update(p.id_product, p);
      } else {
        await this.productStore.add(p);
      }
    }
  }

  // Ambil seluruh daftar produk terakhir dari IndexedDB
  async getAllProducts(): Promise<Product[]> {
    return this.productStore.toArray();
  }
}

