
import React from 'react';

interface TestimonialCardProps {
  quote: string;
  name: string;
  title: string;
  avatar: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ quote, name, title, avatar }) => (
  <div className="bg-white p-8 rounded-lg shadow-md border-l-4 border-secondary">
    <p className="text-gray-600 italic mb-6">"{quote}"</p>
    <div className="flex items-center">
      <img className="w-12 h-12 rounded-full mr-4" src={avatar} alt={name} />
      <div>
        <p className="font-bold text-primary">{name}</p>
        <p className="text-sm text-gray-500">{title}</p>
      </div>
    </div>
  </div>
);

const Testimonials: React.FC = () => {
  const testimonialsList = [
    {
      quote: "Tim KJA Jansen Sinaga sangat profesional dan responsif. Laporan keuangan kami sekarang jauh lebih rapi dan mudah dipahami.",
      name: "Alvin Sinaga",
      title: "CEO, Unilever",
      avatar: "https://picsum.photos/100/100?random=2"
    },
    {
      quote: "Berkat konsultasi pajak dari mereka, kami berhasil menghemat biaya yang signifikan. Sangat direkomendasikan!",
      name: "Luhut",
      title: "CEO, Bekasi Jaya Variasi",
      avatar: "https://picsum.photos/100/100?random=3"
    }
  ];

  return (
    <section className="py-20 bg-light-bg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Apa Kata Klien Kami</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
            Kepercayaan dan kepuasan klien adalah prioritas utama kami.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {testimonialsList.map(testimonial => (
            <TestimonialCard key={testimonial.name} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
