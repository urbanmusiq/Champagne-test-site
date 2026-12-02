import React, { useMemo, useState } from 'react';
import { Check, Plus, Search } from 'lucide-react';
import {
  CHAMPAGNE_CATALOG,
  ChampagneFormat,
  ChampagneProduct,
  CuveeCategory,
} from '../data/champagnes';
import { ChampagneImage } from './ChampagneImage';

interface CellarGridProps {
  onSelectProduct: (product: ChampagneProduct) => void;
  onAddToBag: (product: ChampagneProduct, format: ChampagneFormat, qty: number) => void;
}

const CATEGORIES: CuveeCategory[] = [
  'All Cuvées',
  'Prestige Brut',
  'Blanc de Blancs',
  'Tête de Cuvée',
];

type SortOption = 'featured' | 'price-asc' | 'price-desc';

export const CellarGrid: React.FC<CellarGridProps> = ({
  onSelectProduct,
  onAddToBag,
}) => {
  const [activeCategory, setActiveCategory] = useState<CuveeCategory>('All Cuvées');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = CHAMPAGNE_CATALOG.filter((item) => {
      const matchesCat =
        activeCategory === 'All Cuvées' || item.category === activeCategory;
      const matchesQuery =
        !query ||
        item.house.toLowerCase().includes(query) ||
        item.name.toLowerCase().includes(query) ||
        item.vintage.toLowerCase().includes(query) ||
        item.appellation.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceEur - b.priceEur);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceEur - a.priceEur);
    }
    return list;
  }, [activeCategory, sortBy, searchQuery]);

  const handleQuickAdd = (
    e: React.MouseEvent,
    product: ChampagneProduct
  ) => {
    e.stopPropagation();
    onAddToBag(product, product.formats[0], 1);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev));
    }, 1400);
  };

  return (
    <section id="cellar" className="mx-auto max-w-[1280px] px-6 py-20 md:px-10">
      {/* Section Header */}
      <div className="flex flex-col gap-6 border-b border-[#E4DCCF] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#705846]">
            Curated Collector Allocation
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#1C1A17] md:text-4xl [text-wrap:balance]">
            The Rare Vintage Cellar
          </h2>
        </div>

        {/* Interactive Filter Tabs + Search/Sort */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div
            role="tablist"
            aria-label="Filter champagne by cuvée style"
            className="flex flex-wrap items-center gap-1 rounded-sm border border-[#E4DCCF] bg-[#F3EDE2] p-1"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[36px] rounded-sm px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89246] ${
                    isActive
                      ? 'bg-[#161412] text-[#FAF7F2]'
                      : 'text-[#4A3525] hover:text-[#1C1A17]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Subtle Secondary Search & Sort Toolbar */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#705846]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search house, vintage, or cru..."
            aria-label="Search champagne cellar"
            className="min-h-[40px] w-full rounded-sm border border-[#E4DCCF] bg-white pl-9 pr-3 text-sm text-[#1C1A17] placeholder:text-[#705846]/70 focus:border-[#B89246] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-3 self-end sm:self-auto">
          <span className="text-xs text-[#705846] tabular-nums">
            Showing {filteredProducts.length} of {CHAMPAGNE_CATALOG.length} releases
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort champagnes"
            className="min-h-[40px] rounded-sm border border-[#E4DCCF] bg-white px-3 text-xs font-medium text-[#1C1A17] focus:border-[#B89246] focus:outline-none cursor-pointer"
          >
            <option value="featured">Curated Order</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-12 rounded-sm border border-[#E4DCCF] bg-[#F3EDE2]/60 px-6 py-14 text-center">
          <p className="font-serif text-2xl text-[#1C1A17]">
            No cuvées match “{searchQuery}”
          </p>
          <p className="mt-2 text-sm text-[#705846]">
            Clear your search or return to all cellar allocations.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('All Cuvées');
            }}
            className="mt-5 min-h-[40px] rounded-sm bg-[#161412] px-5 py-2 text-xs font-medium text-[#FAF7F2] transition-colors hover:bg-[#4A3525] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const isAdded = recentlyAddedId === product.id;
            return (
              <article
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className="group flex cursor-pointer flex-col border border-[#E4DCCF] bg-[#FAF7F2] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B89246]/70 hover:shadow-[0_14px_30px_-18px_rgba(74,53,37,0.28)]"
              >
                {/* Uniform Aspect Product Image */}
                <div className="relative aspect-[4/4.5] w-full overflow-hidden border-b border-[#E4DCCF] bg-white">
                  <ChampagneImage
                    src={product.primaryImage}
                    alt={`${product.house} ${product.name} ${product.vintage}`}
                    cropStyle={product.imageCropStyle}
                  />
                </div>

                {/* Card Body: Strict Uniform Field Order */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    {/* Quiet unboxed metadata with typographic separators */}
                    <div className="flex items-center justify-between gap-2 text-xs text-[#705846]">
                      <span className="truncate font-medium uppercase tracking-wider">
                        {product.house} · {product.vintage}
                      </span>
                      <span className="shrink-0 tabular-nums text-[#4A3525]">
                        {product.formats[0].volume}
                      </span>
                    </div>

                    <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-[#1C1A17] group-hover:text-[#4A3525]">
                      {product.name}
                    </h3>

                    <p className="mt-1.5 text-xs text-[#705846]">
                      {product.packaging}
                    </p>
                  </div>

                  {/* Price & Actions Baseline */}
                  <div className="mt-6 flex items-center justify-between border-t border-[#E4DCCF] pt-4">
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-[#705846]">
                        {product.availabilityNote}
                      </span>
                      <span className="font-serif text-xl font-semibold tabular-nums text-[#1C1A17]">
                        €{product.priceEur.toLocaleString('en-IE')}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProduct(product);
                        }}
                        className="min-h-[40px] rounded-sm border border-[#E4DCCF] bg-white px-3 py-2 text-xs font-medium text-[#4A3525] transition-colors duration-150 hover:border-[#4A3525] hover:text-[#1C1A17] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Inspect
                      </button>

                      <button
                        type="button"
                        onClick={(e) => handleQuickAdd(e, product)}
                        className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-sm px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                          isAdded
                            ? 'bg-[#4A3525] text-[#FAF7F2]'
                            : 'bg-[#161412] text-[#FAF7F2] hover:bg-[#B89246] hover:text-[#161412]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Acquire</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
