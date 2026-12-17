import styles from '../styles/Products.module.css';

interface SearchBarProps {
  filterText: string;
  inStockOnly: boolean;
  onFilterTextChange: (value: string) => void;
  onInStockOnlyChange: (value: boolean) => void;
}

export default function SearchBar({
  filterText,
  inStockOnly,
  onFilterTextChange,
  onInStockOnlyChange
}: SearchBarProps) {
  return (
    <form
      className={styles.searchBar}
      onSubmit={(e) => e.preventDefault()}
    >
      <input
        type="text"
        value={filterText}
        placeholder="Search..."
        aria-label="Search products"
        className={styles.searchInput}
        onChange={(e) =>
          onFilterTextChange(e.target.value)
        }
      />

      <label className={styles.checkboxLabel}>
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) =>
            onInStockOnlyChange(e.target.checked)
          }
        />

        Only show products in stock
      </label>
    </form>
  );
}
