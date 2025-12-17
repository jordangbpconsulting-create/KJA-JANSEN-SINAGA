import React from 'react';

const About: React.FC = () => {
  return (
    <section className="py-20 bg-light-bg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="rounded-lg overflow-hidden shadow-2xl">
            <img
              src="JSN.jpeg"
              alt="Jansen Sinaga"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Tentang KJA Jansen Sinaga
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              KJA Jansen Sinaga adalah firma jasa akuntansi yang berdedikasi untuk memberikan solusi keuangan yang komprehensif dan inovatif bagi bisnis dari berbagai skala. Dengan tim yang terdiri dari para profesional berpengalaman, kami berkomitmen untuk menjaga integritas, akurasi, dan kerahasiaan data keuangan klien kami.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Misi kami adalah menjadi mitra strategis bagi kesuksesan finansial Anda, memberikan wawasan yang berharga dan layanan yang andal agar Anda dapat membuat keputusan bisnis terbaik.
            </p>
            <div className="flex space-x-8">
              <div>
                <span className="text-4xl font-bold text-secondary">10+</span>
                <p className="text-gray-500">Tahun Pengalaman</p>
              </div>
              <div>
                <span className="text-4xl font-bold text-secondary">200+</span>
                <p className="text-gray-500">Klien Puas</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
