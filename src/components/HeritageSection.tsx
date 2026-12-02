import React, { useState } from 'react';
import { champagneAsset, HERITAGE_PILLARS } from '../data/champagnes';
import { ChampagneImage } from './ChampagneImage';

export const HeritageSection: React.FC = () => {
  const [activePillarId, setActivePillarId] = useState(HERITAGE_PILLARS[0].id);
  const activePillar =
    HERITAGE_PILLARS.find((p) => p.id === activePillarId) ?? HERITAGE_PILLARS[0];

  return (
    <section
      id="heritage"
      className="border-y border-[#E4DCCF] bg-[#F3EDE2] py-20"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Editorial Visual Collage */}
          <div className="grid grid-cols-12 gap-4 lg:col-span-6">
            <div className="col-span-7 overflow-hidden border border-[#E4DCCF] bg-white">
              <div className="aspect-[4/5]">
                <ChampagneImage
                  src={champagneAsset('/assets/aistudio/04-gold-bottle-detail_eeef0f21.png')}
                  alt="Gold foil champagne capsule with gilded vine leaves and amber light"
                  cropStyle="editorial-cover"
                />
              </div>
            </div>

            <div className="col-span-5 flex flex-col justify-between gap-4">
              <div className="aspect-[4/5] overflow-hidden border border-[#E4DCCF] bg-white">
                <ChampagneImage
                  src={champagneAsset('/assets/aistudio/06-gold-textured-bottle-and-glasses_5d629a2a.png')}
                  alt="Hand-hammered gold champagne bottle beside two crystal flutes"
                  cropStyle="editorial-cover"
                />
              </div>

              <div className="border border-[#E4DCCF] bg-[#FAF7F2] p-4">
                <p className="font-serif text-lg italic leading-snug text-[#4A3525]">
                  “Gold shields every lees-aged vintage from light strike until the cork is drawn.”
                </p>
                <p className="mt-2 text-xs text-[#705846]">
                  Henri Moreau · Head Cellar Archivist, Reims
                </p>
              </div>
            </div>
          </div>

          {/* Right Narrative & Interactive Ritual Tabs */}
          <div className="lg:col-span-6 lg:pl-6">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#705846]">
              Craft &amp; Preservation Philosophy
            </p>

            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#1C1A17] md:text-4xl [text-wrap:balance]">
              {activePillar.heading}
            </h2>

            {/* Interactive Pillar Tabs */}
            <div
              role="tablist"
              aria-label="Champagne preservation and service pillars"
              className="mt-6 flex flex-wrap gap-1 rounded-sm border border-[#E4DCCF] bg-[#FAF7F2] p-1"
            >
              {HERITAGE_PILLARS.map((pillar) => {
                const isActive = pillar.id === activePillarId;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActivePillarId(pillar.id)}
                    className={`min-h-[38px] flex-1 rounded-sm px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-[#4A3525] text-[#FAF7F2]'
                        : 'text-[#4A3525] hover:text-[#1C1A17]'
                    }`}
                  >
                    {pillar.tabLabel}
                  </button>
                );
              })}
            </div>

            <p className="mt-6 text-base leading-relaxed text-[#4A3525]">
              {activePillar.body}
            </p>

            <ul className="mt-6 space-y-3 border-t border-[#E4DCCF] pt-6">
              {activePillar.detailPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm text-[#1C1A17]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B89246]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
