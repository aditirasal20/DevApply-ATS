
import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import AiTools from '../components/AiTools.jsx';
import Testimonials from '../components/Testimonials.jsx';
import Footer from '../components/Footer.jsx';

export default function Home() {
  return (
    <div className="marketing">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <AiTools />
        <Testimonials />
      </main>

      <Footer />
    </div>
  );
}
