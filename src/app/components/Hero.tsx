import Image from 'next/image';
import Link from 'next/link';

import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={`${styles.hero} gradient-bg`}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <span className="tag">Spring / Summer 2024</span>
          <h1 className="headline">
            Elevate your wardrobe with thoughtful essentials.
          </h1>
          <p className="subhead">
            LuxeThreads curates premium fabrics and timeless silhouettes to help
            you look effortless every day. Discover modular pieces designed to mix,
            match, and move with you.
          </p>
          <div className={styles.ctaGroup}>
            <Link href="#collection" className="cta-button">
              Shop the collection
            </Link>
            <Link href="#lookbook" className="cta-button cta-button--ghost">
              Explore lookbook
            </Link>
          </div>
          <dl className={styles.metrics}>
            <div>
              <dt>Fabric innovators</dt>
              <dd>Partnering with 12 sustainable mills worldwide.</dd>
            </div>
            <div>
              <dt>Design philosophy</dt>
              <dd>Minimalist silhouettes with intentional detailing.</dd>
            </div>
          </dl>
        </div>
        <div className={styles.media}>
          <div className={styles.imageStack}>
            <Image
              src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=750&q=80"
              alt="Model wearing LuxeThreads spring collection"
              width={500}
              height={650}
              className={styles.primaryImage}
              priority
            />
            <div className={styles.infoCard}>
              <span className={styles.infoLabel}>Featured Look</span>
              <p>Sierra Linen Set + Atlas Denim Jacket</p>
              <span className={styles.infoPrice}>$297 bundled</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
