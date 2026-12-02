import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { CHAMPAGNE_CATALOG } from '../data/champagnes';

export const TastingConcierge: React.FC = () => {
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [selectedCuvee, setSelectedCuvee] = useState(CHAMPAGNE_CATALOG[0].id);
  const [partySize, setPartySize] = useState('2 Guests');
  const [preferredDate, setPreferredDate] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestEmail.trim() || !preferredDate) {
      setErrorMsg('Please enter your name, email address, and preferred date.');
      return;
    }
    setErrorMsg('');
    const num = Math.floor(100 + Math.random() * 900);
    setConfirmedRef(`MD-SALON-${num}`);
  };

  return (
    <section id="tasting" className="mx-auto max-w-[1280px] px-6 py-20 md:px-10">
      <div className="grid grid-cols-1 gap-12 border border-[#E4DCCF] bg-white p-8 md:p-12 lg:grid-cols-12">
        {/* Left Salon Information */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#705846]">
              Private Sommelier Salon
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#1C1A17] md:text-4xl [text-wrap:balance]">
              Reserve a Private Cellar Tasting
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4A3525]">
              Experience vertical flights of Cristal, Clos Saint-Hilaire, and Grand Siècle by candlelight inside our private tasting room. Hosted Tuesday through Saturday by appointment.
            </p>
          </div>

          <div className="mt-8 space-y-3 border-t border-[#E4DCCF] pt-6 text-xs text-[#4A3525]">
            <div className="flex justify-between gap-4">
              <span className="font-medium text-[#705846]">Reims Chalk Vault</span>
              <span>18 Rue du Tambour, 51100 Reims</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="font-medium text-[#705846]">Mayfair Salon</span>
              <span>24 Mount Street, London W1K</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="font-medium text-[#705846]">Salon Hours</span>
              <span className="tabular-nums">Tue – Sat · 11:00 – 20:00</span>
            </div>
          </div>
        </div>

        {/* Right Interactive Booking Form */}
        <div className="lg:col-span-7 lg:border-l lg:border-[#E4DCCF] lg:pl-12">
          {confirmedRef ? (
            <div className="flex h-full flex-col justify-center border border-[#B89246]/50 bg-[#FAF7F2] p-8">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-6 w-6 text-[#B89246]" aria-hidden="true" />
                <h3 className="font-serif text-2xl font-medium text-[#1C1A17]">
                  Reservation {confirmedRef} Confirmed
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#4A3525]">
                Our head sommelier has received your request for {partySize} on{' '}
                <span className="tabular-nums font-medium">{preferredDate}</span> and will confirm cellar bottle staging at{' '}
                <span className="font-medium">{guestEmail}</span>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setConfirmedRef(null);
                  setGuestName('');
                  setGuestEmail('');
                  setPreferredDate('');
                }}
                className="mt-6 min-h-[40px] self-start rounded-sm border border-[#4A3525] px-5 py-2 text-xs font-medium text-[#1C1A17] hover:bg-[#161412] hover:text-[#FAF7F2] cursor-pointer"
              >
                Request Another Date
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="tasting-name"
                  className="block text-xs font-medium text-[#4A3525]"
                >
                  Guest Name
                </label>
                <input
                  id="tasting-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Éléonore Vance"
                  className="mt-1.5 min-h-[42px] w-full rounded-sm border border-[#E4DCCF] bg-[#FAF7F2] px-3 text-sm text-[#1C1A17] focus:border-[#B89246] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="tasting-email"
                  className="block text-xs font-medium text-[#4A3525]"
                >
                  Email Address
                </label>
                <input
                  id="tasting-email"
                  type="email"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="eleonore@domain.com"
                  className="mt-1.5 min-h-[42px] w-full rounded-sm border border-[#E4DCCF] bg-[#FAF7F2] px-3 text-sm text-[#1C1A17] focus:border-[#B89246] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="tasting-cuvee"
                  className="block text-xs font-medium text-[#4A3525]"
                >
                  Featured Cuvée Focus
                </label>
                <select
                  id="tasting-cuvee"
                  value={selectedCuvee}
                  onChange={(e) => setSelectedCuvee(e.target.value)}
                  className="mt-1.5 min-h-[42px] w-full rounded-sm border border-[#E4DCCF] bg-[#FAF7F2] px-3 text-sm text-[#1C1A17] focus:border-[#B89246] focus:bg-white focus:outline-none cursor-pointer"
                >
                  {CHAMPAGNE_CATALOG.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.house} — {item.name} ({item.vintage})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="tasting-party"
                  className="block text-xs font-medium text-[#4A3525]"
                >
                  Party Size
                </label>
                <select
                  id="tasting-party"
                  value={partySize}
                  onChange={(e) => setPartySize(e.target.value)}
                  className="mt-1.5 min-h-[42px] w-full rounded-sm border border-[#E4DCCF] bg-[#FAF7F2] px-3 text-sm text-[#1C1A17] focus:border-[#B89246] focus:bg-white focus:outline-none cursor-pointer"
                >
                  <option value="2 Guests">2 Guests</option>
                  <option value="4 Guests">4 Guests</option>
                  <option value="6 Guests">6 Guests</option>
                  <option value="Private Salon (Up to 10)">Private Salon (Up to 10)</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="tasting-date"
                  className="block text-xs font-medium text-[#4A3525]"
                >
                  Preferred Date
                </label>
                <input
                  id="tasting-date"
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="mt-1.5 min-h-[42px] w-full rounded-sm border border-[#E4DCCF] bg-[#FAF7F2] px-3 text-sm tabular-nums text-[#1C1A17] focus:border-[#B89246] focus:bg-white focus:outline-none"
                />
              </div>

              {errorMsg && (
                <p className="text-xs font-medium text-[#8B2E2E] sm:col-span-2">
                  {errorMsg}
                </p>
              )}

              <div className="pt-2 sm:col-span-2">
                <button
                  type="submit"
                  className="min-h-[44px] w-full rounded-sm bg-[#161412] px-6 py-3 text-xs font-medium tracking-wide text-[#FAF7F2] transition-colors duration-150 hover:bg-[#B89246] hover:text-[#161412] cursor-pointer sm:w-auto"
                >
                  Request Private Tasting
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
