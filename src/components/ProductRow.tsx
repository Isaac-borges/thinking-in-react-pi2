import type { Product } from '../types/Product';
import styles from '../styles/Products.module.css';

interface ProductRowProps {
  product: Product;
}

export default function ProductRow({
  product
}: ProductRowProps) {
  const name = product.stocked ? (
    product.name
  ) : (
    <span className={styles.outOfStock}>
      {product.name}
    </span>
  );

  return (
    <tr>
      <td>{name}</td>
      <td>{product.price}</td>
    </tr>
  );
}
