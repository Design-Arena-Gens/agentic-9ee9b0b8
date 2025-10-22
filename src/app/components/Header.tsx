import Link from 'next/link';

import styles from './Header.module.css';

const navigation = [
  { label: 'New Arrivals', href: '#collection' },
  { label: 'Collections', href: '#lookbook' },
  { label: 'About', href: '#story' },
  { label: 'Journal', href: '#journal' },
];

export function Header() {
  return (
    <header className={styles.wrapper}>
      <div className="container">
        <div className={styles.inner}>
          <Link href="/" className={styles.logo}>
            LuxeThreads
          </Link>
          <nav className={styles.nav}>
            {navigation.map((item) => (
              <Link key={item.label} href={item.href} className={styles.navLink}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className={styles.actions}>
            <button className={styles.searchButton} aria-label="Search">
              <span className="sr-only">Search</span>
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="m20 20-4.35-4.35m1.35-3.65a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <button className={styles.cartButton}>
              Cart <span className={styles.cartBadge}>2</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
