import styles from './Testimonials.module.css';

const testimonials = [
  {
    id: 'testimonial-1',
    quote:
      'Every piece feels intentional—versatile enough for everyday wear yet elevated for special moments.',
    name: 'Nadia Torres',
    role: 'Fashion Director, MODA Journal',
  },
  {
    id: 'testimonial-2',
    quote:
      'The fabrics are exceptional. LuxeThreads has become my go-to for creating a cohesive seasonal wardrobe.',
    name: 'Clara Jenkins',
    role: 'Lifestyle Creator',
  },
  {
    id: 'testimonial-3',
    quote:
      'Sustainability without compromise. The craftsmanship and fit are second to none.',
    name: 'Avery Lin',
    role: 'Stylist & Consultant',
  },
];

export function Testimonials() {
  return (
    <section id="story" className={`section ${styles.wrapper}`}>
      <div className="container">
        <div className={styles.header}>
          <span className="tag">In their words</span>
          <h2>Celebrated by editors, stylists, and creators worldwide.</h2>
        </div>
        <div className={styles.grid}>
          {testimonials.map((testimonial) => (
            <figure key={testimonial.id} className={styles.card}>
              <blockquote>{testimonial.quote}</blockquote>
              <figcaption>
                <span>{testimonial.name}</span>
                <span>{testimonial.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
