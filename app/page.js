import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main className="max-w-content mx-auto px-4 sm:px-6">
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
      <div className="max-w-content mx-auto px-4 sm:px-6">
        <Footer />
      </div>
    </>
  );
}
