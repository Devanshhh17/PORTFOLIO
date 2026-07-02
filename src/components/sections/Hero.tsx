import { FadeIn } from '../ui/FadeIn';
import { Magnet } from '../ui/Magnet';
import { ContactButton } from '../ui/ContactButton';
import { cn } from '../../utils/utils';

export const Hero = () => {
  return (
    <section className="relative h-screen flex flex-col overflow-x-clip px-6 md:px-10">
      
      {/* Navbar */}
      <FadeIn delay={0} y={-20} className="w-full pt-6 md:pt-8 z-50">
        <nav className="flex justify-between items-center w-full max-w-7xl mx-auto">
          {['About', 'Services', 'Projects', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200"
            >
              {item}
            </a>
          ))}
        </nav>
      </FadeIn>

      {/* Heading */}
      <div className="w-full flex justify-center z-20 mt-6 sm:mt-4 md:-mt-5">
        <div className="overflow-hidden w-full max-w-7xl mx-auto text-center">
          <FadeIn delay={0.15} y={40}>
            <h1 className={cn(
              "hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full",
              "text-[10vw] sm:text-[10.5vw] md:text-[11vw] lg:text-[11.5vw]"
            )}>
              hi, i&apos;m devansh
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* Portrait / Magnet */}
      <FadeIn 
        delay={0.6} 
        y={30}
        className={cn(
          "absolute left-1/2 -translate-x-1/2 z-10",
          "top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0"
        )}
      >
        <Magnet padding={150} strength={3}>
          <img 
            src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png" 
            alt="Hero Portrait" 
            className="w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] object-contain pointer-events-none"
          />
        </Magnet>
      </FadeIn>

      {/* Bottom Bar */}
      <div className="flex justify-between items-end pb-7 sm:pb-8 md:pb-10 z-20 max-w-7xl mx-auto w-full mt-auto">
        <FadeIn delay={0.35} y={20}>
          <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug text-[clamp(0.75rem,1.4vw,1.5rem)] max-w-[160px] sm:max-w-[220px] md:max-w-[280px]">
            a full stack developer & cloud specialist driven by crafting striking projects
          </p>
        </FadeIn>
        
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>

    </section>
  );
};
