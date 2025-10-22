import styles from './Newsletter.module.css';

export function Newsletter() {
  return (
    <section className={`section section--tight ${styles.wrapper}`}>
      <div className="container">
        <div className={styles.inner}>
          <div>
            <span className="tag">Journal Access</span>
            <h2>Join the Atelier Circle.</h2>
            <p>
              Receive weekly styling notes, early access to capsule drops, and behind
              the scenes stories from our design studio.
            </p>
          </div>
          <form className={styles.form}>
            <label htmlFor="email" className="sr-only">
              Email address
            </label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="Enter your email"
              required
            />
            <button type="submit">Subscribe</button>
            <span className={styles.helper}>
              We respect your privacy. Unsubscribe anytime.
            </span>
          </form>
        </div>
      </div>
    </section>
  );
}
