import React from 'react';

const Contact: React.FC = () => {
  return (
    <form 
      action="https://formsubmit.co/rafael.gbpconsulting@gmail.com" 
      method="POST"
    >
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="_next" value="https://google.com" />
      <input type="hidden" name="_subject" value="Pesan Baru dari Website KJA Jansen Sinaga" />
      <input type="hidden" name="_template" value="table" />

      <div className="mb-4">
        <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Nama Lengkap</label>
        <input
          type="text"
          id="name"
          name="name"
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:ring-2"
          required
        />
      </div>

      <div className="mb-4">
        <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:ring-2"
          required
        />
      </div>

      <div className="mb-4">
        <label htmlFor="subject" className="block text-gray-700 font-medium mb-2">Subjek</label>
        <input
          type="text"
          id="subject"
          name="subject"
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:ring-2"
          required
        />
      </div>

      <div className="mb-4">
        <label htmlFor="message" className="block text-gray-700 font-medium mb-2">Pesan</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:ring-2"
          required
        ></textarea>
      </div>

      <button 
        type="submit" 
        className="w-full bg-primary text-white font-bold py-3 px-6 rounded-md hover:bg-blue-800 transition-colors"
      >
        Kirim Pesan
      </button>
    </form>
  );
};

export default Contact;
