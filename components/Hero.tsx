
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-primary text-white min-h-[80vh] flex items-center">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url('https://picsum.photos/1600/900?grayscale&blur=2')" }}
      ></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 animate-fade-in-down">
          Solusi Akuntansi Terpercaya untuk Bisnis Anda
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 text-gray-200 animate-fade-in-up">
          Fokus pada pertumbuhan bisnis Anda, biarkan kami yang mengelola keuangan dengan presisi dan keahlian.
        </p>
        <a 
          href="#contact" 
          className="bg-secondary text-primary font-bold py-3 px-8 rounded-full text-lg hover:bg-emerald-400 transition-all duration-300 transform hover:scale-105"
        >
          Mulai Sekarang
        </a>
      </div>
    </section>
  );
};

export default Hero;
