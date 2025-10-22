import Image from 'next/image';

import styles from './Lookbook.module.css';

const looks = [
  {
    id: 'look-1',
    title: 'Weekend Market',
    description: 'Relaxed layering for a spontaneous city morning.',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'look-2',
    title: 'Studio Session',
    description: 'Sharp tailoring meets breathable natural fibers.',
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'look-3',
    title: 'Golden Hour',
    description: 'Soft neutrals paired with sculptural accessories.',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
  },
];

export function Lookbook() {
  return (
    <section id="lookbook" className={`section gradient-bg ${styles.wrapper}`}>
      <div className="container">
        <div className={styles.header}>
          <span className="tag">Lookbook</span>
          <h2>Designed to be lived in, styled for expression.</h2>
          <p>
            Each look is paired with styling notes from our creative directors.
            Build full outfits or remix individual pieces to create your own capsule.
          </p>
        </div>
        <div className={styles.grid}>
          {looks.map((look) => (
            <article key={look.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                <Image
                  src={look.image}
                  alt={look.title}
                  width={600}
                  height={700}
                  className={styles.image}
                />
              </div>
              <div className={styles.meta}>
                <h3>{look.title}</h3>
                <p>{look.description}</p>
                <button className={styles.linkButton}>Shop the look</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
