import React from 'react';
import { ShoppingBag } from 'lucide-react';

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ bagCount, onOpenBag }) => {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E4DCCF]/80 bg-[#FAF7F2]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-6 py-4 md:px-10">
        {/* Zone 1: Single-element wordmark */}
        <a
          href="#top"
          className="font-serif text-2xl font-semibold tracking-tight text-[#1C1A17] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89246]"
        >
          Maison Dorée
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#4A3525]"
        >
          <a
            href="#cellar"
            className="relative py-1 transition-colors duration-150 hover:text-[#1C1A17] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#B89246] after:transition-transform after:duration-200 hover:after:scale-x-100 whitespace-nowrap shrink-0"
          >
            Cellar
          </a>
          <a
            href="#heritage"
            className="relative py-1 transition-colors duration-150 hover:text-[#1C1A17] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#B89246] after:transition-transform after:duration-200 hover:after:scale-x-100 whitespace-nowrap shrink-0"
          >
            Gold Craft
          </a>
          <a
            href="#provenance"
            className="relative py-1 transition-colors duration-150 hover:text-[#1C1A17] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#B89246] after:transition-transform after:duration-200 hover:after:scale-x-100 whitespace-nowrap shrink-0"
          >
            Provenance
          </a>
          <a
            href="#tasting"
            className="relative py-1 transition-colors duration-150 hover:text-[#1C1A17] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#B89246] after:transition-transform after:duration-200 hover:after:scale-x-100 whitespace-nowrap shrink-0"
          >
            Private Tasting
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex min-h-[40px] items-center gap-2.5 rounded-sm bg-[#161412] px-4 py-2 text-xs font-medium tracking-wide text-[#FAF7F2] transition-colors duration-150 hover:bg-[#4A3525] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89246] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#D1AE63]" aria-hidden="true" />
            <span>Cellar Bag</span>
            <span className="tabular-nums text-[#D1AE63]">({bagCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
};
