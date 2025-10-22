import styles from './BrandStory.module.css';

export function BrandStory() {
  return (
    <section id="journal" className={`section ${styles.wrapper}`}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.story}>
            <span className="tag">Our Story</span>
            <h2>Crafted with intention, guided by community.</h2>
            <p>
              LuxeThreads started in a sunlit studio with a singular mission: to build
              garments that feel as remarkable as they look. We partner with family-run
              ateliers who share our values around fair wages, low-impact production,
              and enduring craftsmanship.
            </p>
            <p>
              Each capsule is released in limited runs to minimize waste and ensure
              obsessive attention to detail. From the first sketch to final packaging,
              our team seeks innovative ways to reduce our footprint and invest in
              regenerative materials.
            </p>
          </div>
          <div className={styles.highlights}>
            <div>
              <span>01</span>
              <h3>Responsible materials</h3>
              <p>
                Organic cotton, FSC-certified viscose, and recycled fibers make up 92%
                of our seasonal lineup.
              </p>
            </div>
            <div>
              <span>02</span>
              <h3>Verified supply chain</h3>
              <p>
                Every supplier is third-party audited and certified across labor,
                environmental, and traceability metrics.
              </p>
            </div>
            <div>
              <span>03</span>
              <h3>Care made simple</h3>
              <p>
                Complimentary lifetime care guides and repair services keep your
                garments in rotation season after season.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
