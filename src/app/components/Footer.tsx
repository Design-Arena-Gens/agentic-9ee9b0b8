import styles from './Footer.module.css';

const footerLinks = [
  {
    title: 'Shop',
    links: ['Women', 'Men', 'Accessories', 'Gift Cards'],
  },
  {
    title: 'About',
    links: ['Our Story', 'Sustainability', 'Careers', 'Press'],
  },
  {
    title: 'Support',
    links: ['Contact', 'Shipping & Returns', 'Size Guide', 'FAQ'],
  },
];

export function Footer() {
  return (
    <footer className={styles.wrapper}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <span className={styles.logo}>LuxeThreads</span>
            <p>
              Thoughtfully designed essentials rooted in modern tailoring and
              sustainable craftsmanship.
            </p>
            <span className={styles.copy}>&copy; {new Date().getFullYear()} LuxeThreads</span>
          </div>
          {footerLinks.map((section) => (
            <div key={section.title} className={styles.column}>
              <h3>{section.title}</h3>
              <ul>
                {section.links.map((link) => (
                  <li key={link}>
                    <a href="#">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
