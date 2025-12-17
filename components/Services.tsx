
import React from 'react';
import { AuditIcon } from './icons/AuditIcon';
import { TaxIcon } from './icons/TaxIcon';
import { BookkeepingIcon } from './icons/BookkeepingIcon';
import { ConsultingIcon } from './icons/ConsultingIcon';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description }) => (
  <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
    <div className="bg-secondary text-white rounded-full w-16 h-16 flex items-center justify-center mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-primary mb-3">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </div>
);


const Services: React.FC = () => {
    const servicesList = [
        {
            icon: <AuditIcon />,
            title: "Audit & Assurance",
            description: "Memberikan keyakinan atas laporan keuangan Anda melalui proses audit yang teliti dan independen."
        },
        {
            icon: <TaxIcon />,
            title: "Konsultasi Pajak",
            description: "Optimalisasi kewajiban pajak Anda dan memastikan kepatuhan penuh terhadap peraturan yang berlaku."
        },
        {
            icon: <BookkeepingIcon />,
            title: "Jasa Pembukuan",
            description: "Menyediakan layanan pembukuan yang akurat dan teratur agar Anda selalu update dengan kondisi keuangan."
        },
        {
            icon: <ConsultingIcon />,
            title: "Penasihat Bisnis",
            description: "Memberikan wawasan strategis untuk membantu meningkatkan profitabilitas dan efisiensi operasional."
        }
    ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Layanan Profesional Kami</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
            Kami menyediakan beragam layanan akuntansi untuk memenuhi semua kebutuhan bisnis Anda.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesList.map(service => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
