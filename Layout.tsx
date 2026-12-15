
import React from 'react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col items-center">
      <header className="w-full max-w-7xl px-6 py-8 flex justify-between items-center border-b border-neutral-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#D4AF37] rounded-full flex items-center justify-center text-black font-serif text-xl font-bold">C</div>
          <h1 className="text-2xl font-serif tracking-widest text-[#D4AF37]">CHRONOS ATELIER</h1>
        </div>
        <nav className="hidden md:flex gap-8 text-sm uppercase tracking-widest font-semibold text-neutral-400">
          <a href="#" className="hover:text-[#D4AF37] transition-colors">Portraits</a>
          <a href="#" className="hover:text-[#D4AF37] transition-colors">Curator's Lab</a>
          <a href="#" className="hover:text-[#D4AF37] transition-colors">Exhibition</a>
        </nav>
      </header>
      <main className="w-full max-w-7xl px-6 py-12 flex-1">
        {children}
      </main>
      <footer className="w-full py-12 border-t border-neutral-800 text-center text-neutral-600 text-xs uppercase tracking-widest">
        &copy; {new Date().getFullYear()} Chronos Atelier • Developed with Excellence by pavan
      </footer>
    </div>
  );
};
