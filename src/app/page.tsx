import { BrandStory } from './components/BrandStory';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Lookbook } from './components/Lookbook';
import { Newsletter } from './components/Newsletter';
import { ProductShowcase } from './components/ProductShowcase';
import { Testimonials } from './components/Testimonials';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProductShowcase />
        <Lookbook />
        <Testimonials />
        <BrandStory />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
