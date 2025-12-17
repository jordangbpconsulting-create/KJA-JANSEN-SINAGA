
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p>&copy; {currentYear} KJA Jansen Sinaga Services. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
