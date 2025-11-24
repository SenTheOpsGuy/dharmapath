import { useState } from 'react';
import ProductGrid from '../components/products/ProductGrid';
import productsData from '../data/products.json';
import type { Product } from '../types';

export default function Products() {
  const [products] = useState<Product[]>(productsData as Product[]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
          Spiritual Products
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Discover 10 sacred products to enhance your daily spiritual practice
        </p>
      </div>

      <ProductGrid products={products} />
    </div>
  );
}
