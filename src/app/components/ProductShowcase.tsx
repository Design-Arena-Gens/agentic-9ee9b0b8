import { products } from '@/data/products';

import { ProductCard } from './ProductCard';
import styles from './ProductShowcase.module.css';

export function ProductShowcase() {
  return (
    <section id="collection" className="section">
      <div className="container">
        <div className={styles.header}>
          <span className="tag">Modular Capsule</span>
          <div>
            <h2 className={styles.title}>Curated edits for every occasion.</h2>
            <p className={styles.subtitle}>
              Discover foundational pieces designed for layering, movement, and
              effortless styling. Our spring capsule reimagines core silhouettes with
              elevated textures and precise tailoring.
            </p>
          </div>
        </div>
        <div className={styles.grid}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
