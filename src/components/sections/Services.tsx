import { FadeIn } from '../ui/FadeIn';


const services = [
  {
    num: "01",
    title: "Frontend Development",
    desc: "Building responsive, high-performance UIs using React.js, Tailwind CSS, JavaScript (ES6), HTML5, and CSS3."
  },
  {
    num: "02",
    title: "Backend Development",
    desc: "Designing scalable REST APIs and server-side architectures with Node.js and Express.js."
  },
  {
    num: "03",
    title: "Database Management",
    desc: "Architecting and managing relational and NoSQL data structures across PostgreSQL, MSSQL, and MongoDB."
  },
  {
    num: "04",
    title: "Core Programming",
    desc: "Solving complex computational problems using Java, Python, C++, with a strong focus on Data Structures, Algorithms, and OOP."
  },
  {
    num: "05",
    title: "Enterprise Systems (ERP)",
    desc: "Foundational mastery in enterprise architectures and cross-functional business execution models via SAP S/4 HANA."
  }
];

export const Services = () => {
  return (
    <section 
      id="services" 
      className="bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 relative z-10"
    >
      <FadeIn delay={0} y={40}>
        <h2 className="font-black uppercase text-center mb-16 sm:mb-20 md:mb-28 text-[clamp(3rem,12vw,160px)] leading-none">
          Services
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto flex flex-col">
        {services.map((service, i) => (
          <FadeIn 
            key={service.num} 
            delay={i * 0.1} 
            y={20}
            className="flex flex-col md:flex-row md:items-center gap-6 md:gap-16 py-8 sm:py-10 md:py-12 border-b border-[#0C0C0C]/15 last:border-b-0"
          >
            <div className="font-black text-[#0C0C0C] text-[clamp(3rem,10vw,140px)] leading-none md:w-[200px] shrink-0">
              {service.num}
            </div>
            <div className="flex flex-col gap-2 sm:gap-4 flex-1">
              <h3 className="font-medium uppercase text-[clamp(1rem,2.2vw,2.1rem)]">
                {service.title}
              </h3>
              <p className="font-light leading-relaxed max-w-2xl text-[clamp(0.85rem,1.6vw,1.25rem)] opacity-60">
                {service.desc}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};
