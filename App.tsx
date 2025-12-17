import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';




const App: React.FC = () => {
  return (
    <div className="bg-white font-sans text-dark-text">
      <Header />
      <main>
        <div id="home">
          <Hero />
        </div>
        <div id="about">
          <About />
        </div>
        <div id="services">
          <Services />
          <div id="team">
          </div>

        </div>
        <div id="testimonials">
          <Testimonials />
        </div>
        <div id="contact">
          <Contact />
        </div>
      </main>

      {/* WhatsApp Floating Buttons */}
      <a
        href="https://wa.me/6287886603004"
        className="fixed bottom-20 right-4 bg-green-500 text-white px-4 py-3 rounded-full shadow-lg"
      >
        Admin 1
      </a>

      <a
        href="https://wa.me/6281285664053?text=Halo%20ganteng"
        className="fixed bottom-4 right-4 bg-blue-500 text-white px-4 py-3 rounded-full shadow-lg"
      >
        Admin 2
      </a>

      <Footer />
    </div>
  );
};

export default App;
