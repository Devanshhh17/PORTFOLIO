import { FadeIn } from '../ui/FadeIn';
import { ContactButton } from '../ui/ContactButton';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

export const Contact = () => {
  return (
    <section 
      id="contact" 
      className="bg-[#0C0C0C] relative z-20 px-5 sm:px-8 md:px-10 py-24 sm:py-32 flex flex-col items-center justify-center text-center"
    >
      <FadeIn delay={0} y={40}>
        <h2 className="hero-heading font-black uppercase mb-8 text-[clamp(2.5rem,8vw,100px)] leading-none tracking-tight">
          Let's work together
        </h2>
      </FadeIn>
      
      <FadeIn delay={0.15} y={20}>
        <p className="text-[#D7E2EA] font-medium leading-relaxed max-w-[560px] text-[clamp(1rem,2vw,1.35rem)] mb-12 opacity-80">
          I'm currently available for new projects and collaborations. If you're looking to build something incredible, let's get in touch.
        </p>
      </FadeIn>

      <FadeIn delay={0.3} y={20}>
        <div className="flex flex-col sm:flex-row items-center gap-6 mb-24">
          <a href="mailto:devanshgaur332@gmail.com">
            <ContactButton>Say Hello</ContactButton>
          </a>
        </div>
      </FadeIn>

      {/* Footer Line */}
      <div className="w-full max-w-7xl border-t border-[#D7E2EA]/10 pt-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <p className="text-[#D7E2EA]/50 text-sm font-medium uppercase tracking-wider">
          © {new Date().getFullYear()} Devansh Gaur
        </p>
        
        <div className="flex items-center gap-6">
          <a href="https://github.com/Devanshhh17" target="_blank" rel="noreferrer" className="text-[#D7E2EA]/50 hover:text-[#D7E2EA] transition-colors">
            <FaGithub size={20} />
          </a>
          <a href="https://www.linkedin.com/in/devansh-gaur-890683285" target="_blank" rel="noreferrer" className="text-[#D7E2EA]/50 hover:text-[#D7E2EA] transition-colors">
            <FaLinkedin size={20} />
          </a>
          <a href="mailto:devanshgaur332@gmail.com" className="text-[#D7E2EA]/50 hover:text-[#D7E2EA] transition-colors">
            <FaEnvelope size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};
