import React from "react";

const teamMembers = [
  {
    name: "Jansen Sinaga, SE., Ak., CA",
    role: "Managing Partner",
    image: "/team/jansen.jpg",
  },
  {
    name: "Maria Silitonga, SE., Ak.",
    role: "Senior Auditor",
    image: "/public/team/ica01.png",
  },
  {
    name: "Rafael Siregar",
    role: "Finance Consultant",
    image: "/team/rafael.jpg",
  },
  {
    name: "Andi Purba",
    role: "Tax Advisor",
    image: "/team/andi.jpg",
  },
  {
    name: "Grace Hutapea",
    role: "Accounting Specialist",
    image: "/team/grace.jpg",
  },
  {
    name: "Eka Simanjuntak",
    role: "Audit Associate",
    image: "/team/eka.jpg",
  },
  {
    name: "Tono Sitompul",
    role: "IT & System Analyst",
    image: "/team/tono.jpg",
  },
  {
    name: "Sinta Manurung",
    role: "Client Support",
    image: "/team/sinta.jpg",
  },
];

const Team: React.FC = () => {
  return (
    <section className="py-20 bg-light-bg" id="team">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">
            Tim Kami
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Tim profesional kami berdedikasi untuk memberikan layanan akuntansi
            dan konsultasi bisnis terbaik bagi setiap klien.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-56 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-primary mb-1">
                  {member.name}
                </h3>
                <p className="text-gray-600 text-sm">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
