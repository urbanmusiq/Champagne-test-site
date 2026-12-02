import React, { useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { ChampagneFormat, ChampagneProduct } from '../data/champagnes';
import { ChampagneImage } from './ChampagneImage';

export interface BagItem {
  product: ChampagneProduct;
  format: ChampagneFormat;
  quantity: number;
}

interface CellarBagDrawerProps {
  isOpen: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, formatLabel: string, delta: number) => void;
  onRemoveItem: (productId: string, formatLabel: string) => void;
  onClearBag: () => void;
}

export const CellarBagDrawer: React.FC<CellarBagDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}) => {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [orderRef, setOrderRef] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && items.length > 0 && step === 'confirmed') {
      setStep('bag');
    }
  }, [isOpen, items.length, step]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.format.priceEur * item.quantity,
    0
  );
  const freeCourierThreshold = 1200;
  const shippingFee = subtotal === 0 || subtotal >= freeCourierThreshold ? 0 : 45;
  const total = subtotal + shippingFee;

  const handleConfirmAllocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !address.trim() || !postalCode.trim()) {
      setFormError('Please complete all recipient and delivery fields.');
      return;
    }
    setFormError('');
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setOrderRef(`MD-2026-${randomNum}`);
    onClearBag();
    setStep('confirmed');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cellar Bag and Allocation Checkout"
      className="fixed inset-0 z-50 flex justify-end bg-[#161412]/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-[#E4DCCF] bg-[#FAF7F2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E4DCCF] px-6 py-5">
          <div>
            <h2 className="font-serif text-2xl font-medium text-[#1C1A17]">
              {step === 'confirmed'
                ? 'Allocation Confirmed'
                : step === 'checkout'
                ? 'Private Courier Details'
                : 'Your Cellar Bag'}
            </h2>
            <p className="text-xs text-[#705846]">
              Climate-controlled 11°C dispatch from Reims
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close cellar bag"
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#E4DCCF] bg-white text-[#1C1A17] hover:border-[#4A3525] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === 'confirmed' ? (
            <div className="border border-[#B89246]/50 bg-white p-6">
              <div className="flex items-center gap-3 text-[#4A3525]">
                <CheckCircle2 className="h-6 w-6 text-[#B89246]" aria-hidden="true" />
                <span className="font-serif text-xl font-semibold text-[#1C1A17]">
                  Allocation #{orderRef} Confirmed
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#4A3525]">
                Thank you, {fullName}. Your bottles are being prepared in UV-shielded coffrets for temperature-monitored dispatch to {address}, {postalCode}.
              </p>
              <div className="mt-5 border-t border-[#E4DCCF] pt-4 text-xs text-[#705846]">
                <p>Dispatch Window: Within 48 business hours</p>
                <p className="mt-1">Payment Method: Private Invoice / Insured Courier Settlement</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setStep('bag');
                  onClose();
                }}
                className="mt-6 min-h-[44px] w-full rounded-sm bg-[#161412] px-5 py-3 text-xs font-medium tracking-wide text-[#FAF7F2] hover:bg-[#4A3525] cursor-pointer"
              >
                Return to Cellar
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-serif text-2xl text-[#1C1A17]">
                Your cellar bag is empty
              </p>
              <p className="mt-2 text-sm text-[#705846]">
                Select a Grand Cru vintage or coffret release to begin an allocation.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 min-h-[40px] rounded-sm bg-[#161412] px-5 py-2.5 text-xs font-medium text-[#FAF7F2] hover:bg-[#4A3525] cursor-pointer"
              >
                Browse Vintages
              </button>
            </div>
          ) : step === 'bag' ? (
            <div className="space-y-5">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.format.label}`}
                  className="flex gap-4 border-b border-[#E4DCCF] pb-5"
                >
                  <div className="h-24 w-20 shrink-0 overflow-hidden border border-[#E4DCCF] bg-white">
                    <ChampagneImage
                      src={item.product.primaryImage}
                      alt={item.product.name}
                      cropStyle={item.product.imageCropStyle}
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-medium uppercase tracking-wider text-[#705846]">
                          {item.product.house} · {item.product.vintage}
                        </p>
                        <button
                          type="button"
                          aria-label={`Remove ${item.product.name}`}
                          onClick={() =>
                            onRemoveItem(item.product.id, item.format.label)
                          }
                          className="text-[#705846] hover:text-[#1C1A17] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <h3 className="mt-0.5 font-serif text-base font-semibold text-[#1C1A17]">
                        {item.product.name}
                      </h3>
                      <p className="text-xs text-[#705846]">{item.format.label}</p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center border border-[#E4DCCF] bg-white">
                        <button
                          type="button"
                          aria-label="Decrease bottle quantity"
                          onClick={() =>
                            onUpdateQty(item.product.id, item.format.label, -1)
                          }
                          className="flex h-8 w-8 items-center justify-center text-[#1C1A17] hover:bg-[#F3EDE2] cursor-pointer"
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="w-8 text-center text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase bottle quantity"
                          onClick={() =>
                            onUpdateQty(item.product.id, item.format.label, 1)
                          }
                          className="flex h-8 w-8 items-center justify-center text-[#1C1A17] hover:bg-[#F3EDE2] cursor-pointer"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="font-serif text-base font-semibold tabular-nums text-[#1C1A17]">
                        €
                        {(item.format.priceEur * item.quantity).toLocaleString(
                          'en-IE'
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <form id="allocation-checkout-form" onSubmit={handleConfirmAllocation} className="space-y-4">
              <p className="text-xs leading-relaxed text-[#4A3525]">
                All allocations ship via insured temperature-controlled courier. Complimentary above €1,200.
              </p>

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-medium text-[#4A3525]"
                >
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Camille Laurent"
                  className="mt-1.5 min-h-[42px] w-full rounded-sm border border-[#E4DCCF] bg-white px-3 text-sm text-[#1C1A17] focus:border-[#B89246] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-medium text-[#4A3525]"
                >
                  Telephone (for Courier Coordination)
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+33 1 42 68 55 00"
                  className="mt-1.5 min-h-[42px] w-full rounded-sm border border-[#E4DCCF] bg-white px-3 text-sm text-[#1C1A17] focus:border-[#B89246] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-xs font-medium text-[#4A3525]"
                >
                  Delivery Address
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="14 Place Vendôme, Paris"
                  className="mt-1.5 min-h-[42px] w-full rounded-sm border border-[#E4DCCF] bg-white px-3 text-sm text-[#1C1A17] focus:border-[#B89246] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-postal"
                  className="block text-xs font-medium text-[#4A3525]"
                >
                  Postal Code
                </label>
                <input
                  id="checkout-postal"
                  type="text"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="75001"
                  className="mt-1.5 min-h-[42px] w-full rounded-sm border border-[#E4DCCF] bg-white px-3 text-sm text-[#1C1A17] focus:border-[#B89246] focus:outline-none"
                />
              </div>

              {formError && (
                <p className="text-xs font-medium text-[#8B2E2E]">{formError}</p>
              )}
            </form>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="border-t border-[#E4DCCF] bg-[#F3EDE2] px-6 py-5">
            <div className="space-y-2 text-xs text-[#4A3525]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium">
                  €{subtotal.toLocaleString('en-IE')}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Climate-Controlled Courier</span>
                <span className="tabular-nums font-medium">
                  {shippingFee === 0 ? 'Complimentary' : `€${shippingFee}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E4DCCF] pt-2 text-sm font-semibold text-[#1C1A17]">
                <span>Total Allocation</span>
                <span className="font-serif text-lg tabular-nums">
                  €{total.toLocaleString('en-IE')}
                </span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-4 min-h-[44px] w-full rounded-sm bg-[#161412] px-5 py-3 text-xs font-medium tracking-wide text-[#FAF7F2] transition-colors hover:bg-[#B89246] hover:text-[#161412] cursor-pointer"
              >
                Proceed to Allocation Checkout
              </button>
            ) : (
              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="min-h-[44px] rounded-sm border border-[#E4DCCF] bg-white px-4 py-3 text-xs font-medium text-[#4A3525] hover:border-[#4A3525] cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="allocation-checkout-form"
                  className="min-h-[44px] flex-1 rounded-sm bg-[#161412] px-5 py-3 text-xs font-medium tracking-wide text-[#FAF7F2] transition-colors hover:bg-[#B89246] hover:text-[#161412] cursor-pointer"
                >
                  Confirm Allocation (€{total.toLocaleString('en-IE')})
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
