'use client';

import { useProducts } from '@/hooks/useProducts';
import ProductList from '@/components/ProductList';

export default function Home() {
  const {
    products,
    isLoading,
    createProduct,
    updateProduct,
    deleteProduct,
    resetDatabase
  } = useProducts();

  return (
    <ProductList
      products={products}
      isLoading={isLoading}
      createProduct={createProduct}
      updateProduct={updateProduct}
      deleteProduct={deleteProduct}
      resetDatabase={resetDatabase}
    />
  );
}
