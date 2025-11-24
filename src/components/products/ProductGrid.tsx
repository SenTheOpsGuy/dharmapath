import { HTMLAttributes } from 'react';
import { clsx } from 'clsx';
import ProductCard from './ProductCard';
import type { Product } from '../../types';

export interface ProductGridProps extends HTMLAttributes<HTMLDivElement> {
  products: Product[];
  loading?: boolean;
}

export default function ProductGrid({
  products,
  loading = false,
  className,
  ...props
}: ProductGridProps) {
  if (loading) {
    return (
      <div className={clsx('grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6', className)} {...props}>
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="animate-pulse bg-gray-200 dark:bg-gray-700 rounded-lg h-96"
          />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400 text-lg">
          No products found
        </p>
      </div>
    );
  }

  return (
    <div
      className={clsx('grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6', className)}
      {...props}
    >
      {products.map((product) => (
        <ProductCard key={product.product_id} product={product} />
      ))}
    </div>
  );
}
