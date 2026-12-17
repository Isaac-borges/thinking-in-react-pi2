import { useState } from 'react';
import type { Product } from '../types/Product';

import SearchBar from './SearchBar';
import ProductTable from './ProductTable';

import styles from '../styles/Products.module.css';

interface FilterableProductTableProps {
  products: Product[];
}

export default function FilterableProductTable({
  products
}: FilterableProductTableProps) {
  const [filterText, setFilterText] =
    useState<string>('');

  const [inStockOnly, setInStockOnly] =
    useState<boolean>(false);

  return (
    <div className={styles.container}>
      <h1>Produtos Web</h1>

      <SearchBar
        filterText={filterText}
        inStockOnly={inStockOnly}
        onFilterTextChange={setFilterText}
        onInStockOnlyChange={setInStockOnly}
      />

      <ProductTable
        products={products}
        filterText={filterText}
        inStockOnly={inStockOnly}
      />
    </div>
  );
}
