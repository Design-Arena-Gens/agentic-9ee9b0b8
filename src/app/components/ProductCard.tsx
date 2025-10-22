import Image from 'next/image';

import type { Product } from '@/data/products';

import styles from './ProductCard.module.css';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={product.image}
          alt={product.name}
          width={480}
          height={600}
          className={styles.image}
        />
        {product.tags.length > 0 ? (
          <div className={styles.tagStack}>
            {product.tags.map((tag) => (
              <span key={tag} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>
        ) : null}
      </div>
      <div className={styles.meta}>
        <div>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
        </div>
        <div className={styles.bottomRow}>
          <span className={styles.price}>{product.price}</span>
          <button className={styles.addButton}>Add to bag</button>
        </div>
      </div>
    </article>
  );
}
