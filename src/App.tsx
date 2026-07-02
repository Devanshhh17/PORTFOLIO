import { useEffect } from 'react';
import Lenis from 'lenis';
import { Hero } from './components/sections/Hero';

import { About } from './components/sections/About';
import { Services } from './components/sections/Services';
import { Projects } from './components/sections/Projects';
import { Contact } from './components/sections/Contact';
import { CustomCursor } from './components/ui/CustomCursor';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
    });
    
    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="overflow-x-clip min-h-screen">
      <CustomCursor />
      <main className="flex flex-col w-full">
        <Hero />

        <About />
        <Services />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

export default App;
