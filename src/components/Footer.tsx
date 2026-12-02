import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#E4DCCF] bg-[#161412] text-[#C7BFB3]">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between md:px-10">
        <div>
          <p className="font-serif text-2xl font-medium text-[#FAF7F2]">
            Maison Dorée
          </p>
          <p className="mt-1 text-xs text-[#C7BFB3]">
            Fine &amp; Rare Champagne · Reims · London
          </p>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#E4DCCF]"
        >
          <a href="#cellar" className="hover:text-[#D1AE63] transition-colors">
            Cellar Allocation
          </a>
          <a href="#heritage" className="hover:text-[#D1AE63] transition-colors">
            Gold Preservation
          </a>
          <a href="#provenance" className="hover:text-[#D1AE63] transition-colors">
            Provenance
          </a>
          <a href="#tasting" className="hover:text-[#D1AE63] transition-colors">
            Private Tasting
          </a>
        </nav>

        <p className="text-xs text-[#9B9286]">
          © {new Date().getFullYear()} Maison Dorée. Enjoy fine champagne responsibly.
        </p>
      </div>
    </footer>
  );
};
