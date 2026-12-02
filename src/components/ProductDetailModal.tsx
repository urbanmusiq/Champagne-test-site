import React, { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { ChampagneFormat, ChampagneProduct } from '../data/champagnes';
import { ChampagneImage } from './ChampagneImage';

interface ProductDetailModalProps {
  product: ChampagneProduct | null;
  onClose: () => void;
  onAddToBag: (product: ChampagneProduct, format: ChampagneFormat, qty: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToBag,
}) => {
  const [selectedFormatIdx, setSelectedFormatIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setSelectedFormatIdx(0);
    setQuantity(1);
    setActiveImageIdx(0);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const selectedFormat = product.formats[selectedFormatIdx] ?? product.formats[0];
  const images = product.secondaryImage
    ? [
        { src: product.primaryImage, crop: product.imageCropStyle, label: 'Coffret View' },
        { src: product.secondaryImage, crop: 'editorial-cover' as const, label: 'Cellar Detail' },
      ]
    : [{ src: product.primaryImage, crop: product.imageCropStyle, label: 'Primary View' }];

  const currentImg = images[activeImageIdx] ?? images[0];

  const handleAdd = () => {
    onAddToBag(product, selectedFormat, quantity);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#161412]/75 p-4 backdrop-blur-xs md:p-8"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#E4DCCF] bg-[#FAF7F2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close bottle details"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-sm border border-[#E4DCCF] bg-white text-[#1C1A17] transition-colors hover:border-[#4A3525] cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Sticky Gallery */}
          <div className="border-b border-[#E4DCCF] bg-white p-6 md:col-span-5 md:border-b-0 md:border-r">
            <div className="aspect-[4/4.6] w-full overflow-hidden bg-white">
              <ChampagneImage
                src={currentImg.src}
                alt={`${product.house} ${product.name}`}
                cropStyle={currentImg.crop}
              />
            </div>

            {images.length > 1 && (
              <div className="mt-4 flex items-center gap-2">
                {images.map((img, idx) => (
                  <button
                    key={img.label}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`min-h-[36px] flex-1 border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      activeImageIdx === idx
                        ? 'border-[#161412] bg-[#161412] text-[#FAF7F2]'
                        : 'border-[#E4DCCF] bg-[#FAF7F2] text-[#4A3525] hover:border-[#B89246]'
                    }`}
                  >
                    {img.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="flex flex-col justify-between p-6 md:col-span-7 md:p-8">
            <div>
              <div className="flex flex-wrap items-center gap-2 pr-10 text-xs font-medium uppercase tracking-wider text-[#705846]">
                <span>{product.house}</span>
                <span aria-hidden="true">·</span>
                <span>{product.vintage}</span>
                <span aria-hidden="true">·</span>
                <span>{product.appellation}</span>
              </div>

              <h2
                id="pdp-title"
                className="mt-2 font-serif text-3xl font-medium leading-tight text-[#1C1A17]"
              >
                {product.name}
              </h2>

              <div className="mt-4 flex items-baseline gap-4">
                <span className="font-serif text-3xl font-semibold tabular-nums text-[#1C1A17]">
                  €{selectedFormat.priceEur.toLocaleString('en-IE')}
                </span>
                <span className="text-xs text-[#705846] tabular-nums">
                  {selectedFormat.bottlesRemaining} bottles available in Reims vault
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#4A3525]">
                {product.shortSummary}
              </p>

              {/* Format Selector */}
              <div className="mt-6">
                <p className="text-xs font-medium uppercase tracking-wider text-[#705846]">
                  Bottle Format
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.formats.map((format, idx) => {
                    const isSelected = idx === selectedFormatIdx;
                    return (
                      <button
                        key={format.label}
                        type="button"
                        onClick={() => setSelectedFormatIdx(idx)}
                        className={`min-h-[40px] rounded-sm border px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-[#161412] bg-[#161412] text-[#FAF7F2]'
                            : 'border-[#E4DCCF] bg-white text-[#1C1A17] hover:border-[#B89246]'
                        }`}
                      >
                        {format.label} — €{format.priceEur}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Technical & Tasting Breakdown */}
              <div className="mt-6 space-y-3 border-t border-[#E4DCCF] pt-5 text-xs">
                <div className="grid grid-cols-3 gap-2">
                  <span className="font-medium text-[#705846]">Assemblage</span>
                  <span className="col-span-2 text-[#1C1A17]">{product.blend}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <span className="font-medium text-[#705846]">Dosage</span>
                  <span className="col-span-2 tabular-nums text-[#1C1A17]">
                    {product.dosage}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <span className="font-medium text-[#705846]">Drinking Window</span>
                  <span className="col-span-2 tabular-nums text-[#1C1A17]">
                    {product.drinkingWindow}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <span className="font-medium text-[#705846]">Nose</span>
                  <span className="col-span-2 text-[#1C1A17]">
                    {product.tastingNotes.nose}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <span className="font-medium text-[#705846]">Palate</span>
                  <span className="col-span-2 text-[#1C1A17]">
                    {product.tastingNotes.palate}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <span className="font-medium text-[#705846]">Finish</span>
                  <span className="col-span-2 text-[#1C1A17]">
                    {product.tastingNotes.finish}
                  </span>
                </div>
              </div>
            </div>

            {/* Quantity & Primary CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#E4DCCF] pt-6">
              <div className="flex items-center border border-[#E4DCCF] bg-white">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-11 w-10 items-center justify-center text-[#1C1A17] hover:bg-[#F3EDE2] cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span className="w-10 text-center text-sm font-medium tabular-nums text-[#1C1A17]">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() =>
                    setQuantity((q) => Math.min(selectedFormat.bottlesRemaining, q + 1))
                  }
                  className="flex h-11 w-10 items-center justify-center text-[#1C1A17] hover:bg-[#F3EDE2] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="min-h-[44px] flex-1 rounded-sm bg-[#161412] px-6 py-3 text-sm font-medium tracking-wide text-[#FAF7F2] transition-colors duration-150 hover:bg-[#B89246] hover:text-[#161412] cursor-pointer whitespace-nowrap"
              >
                Add to Cellar Bag · €
                {(selectedFormat.priceEur * quantity).toLocaleString('en-IE')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
