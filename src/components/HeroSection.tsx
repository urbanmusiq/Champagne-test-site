import React from 'react';
import { ArrowRight } from 'lucide-react';
import { champagneAsset } from '../data/champagnes';

export const HeroSection: React.FC = () => {
  return (
    <section id="top" className="bg-[#161412] text-[#FAF7F2]">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
          {/* Left Typography Column */}
          <div className="relative z-10 flex flex-col justify-center px-6 py-16 md:px-12 lg:col-span-6 lg:py-24 xl:px-16">
            <p className="mb-4 text-xs font-medium tracking-[0.18em] uppercase text-[#D1AE63]">
              Fine &amp; Rare Champagne · Reims &amp; London
            </p>

            <h1
              className="font-serif font-normal tracking-tight text-[#FAF7F2] [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.5rem, 4.6vw, 4.25rem)', lineHeight: 1.06 }}
            >
              A Legacy in Every Pour
            </h1>

            <p className="mt-6 max-w-lg font-serif text-xl italic leading-relaxed text-[#E4DCCF] md:text-2xl">
              “To preserve the finest champagne we only use gold.”
            </p>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#C7BFB3] md:text-base">
              Curated direct-from-cellar allocations of Grand Cru vintages, single-parcel walnut coffrets, and light-shielded Tête de Cuvée releases.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href="#cellar"
                className="inline-flex min-h-[44px] items-center gap-3 rounded-sm bg-[#B89246] px-6 py-3 text-sm font-medium tracking-wide text-[#161412] transition-colors duration-150 hover:bg-[#D1AE63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D1AE63] whitespace-nowrap shrink-0"
              >
                <span>Explore the Cellar</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#heritage"
                className="inline-flex min-h-[44px] items-center border-b border-[#B89246]/60 py-2 text-sm font-medium text-[#FAF7F2] transition-colors duration-150 hover:border-[#D1AE63] hover:text-[#D1AE63] whitespace-nowrap shrink-0"
              >
                Why We Use Gold
              </a>
            </div>
          </div>

          {/* Right Pouring Champagne Showcase */}
          <div className="relative min-h-[340px] lg:col-span-6 lg:min-h-[580px] overflow-hidden">
            <img
              src={champagneAsset('/assets/aistudio/05-champagne-pouring-hero_7d5fac3c.png')}
              alt="Sommelier pouring Grand Siècle rare champagne into a crystal flute"
              referrerPolicy="no-referrer"
              className="h-[115%] w-full object-cover object-top"
            />
            {/* Measured gradient scrims for seamless charcoal integration */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#161412] via-[#161412]/35 to-transparent lg:w-1/3"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#161412] via-[#161412]/70 to-transparent"
            />
          </div>
        </div>

        {/* Full-width 4-column Provenance Strip below hero split */}
        <div
          id="provenance"
          className="border-t border-[#FAF7F2]/12 bg-[#1C1A17] px-6 py-6 md:px-12 xl:px-16"
        >
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
            <div className="border-r border-[#FAF7F2]/10 pr-4 last:border-r-0">
              <p className="font-serif text-2xl font-medium tabular-nums text-[#D1AE63]">
                1999 – 2012
              </p>
              <p className="mt-1 text-xs tracking-wide text-[#C7BFB3]">
                Library &amp; Prestige Vintages
              </p>
            </div>

            <div className="lg:border-r lg:border-[#FAF7F2]/10 lg:pr-4">
              <p className="font-serif text-2xl font-medium tabular-nums text-[#D1AE63]">
                100%
              </p>
              <p className="mt-1 text-xs tracking-wide text-[#C7BFB3]">
                Château-Tracked Provenance
              </p>
            </div>

            <div className="border-r border-[#FAF7F2]/10 pr-4">
              <p className="font-serif text-2xl font-medium tabular-nums text-[#D1AE63]">
                11°C · 75%
              </p>
              <p className="mt-1 text-xs tracking-wide text-[#C7BFB3]">
                Chalk Cellar Climate Control
              </p>
            </div>

            <div>
              <p className="font-serif text-2xl font-medium tabular-nums text-[#D1AE63]">
                48 Hours
              </p>
              <p className="mt-1 text-xs tracking-wide text-[#C7BFB3]">
                Insured White-Glove Dispatch
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
