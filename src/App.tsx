import { useEffect, useState } from 'react';
import { CellarBagDrawer, BagItem } from './components/CellarBagDrawer';
import { CellarGrid } from './components/CellarGrid';
import { Footer } from './components/Footer';
import { HeritageSection } from './components/HeritageSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProductDetailModal } from './components/ProductDetailModal';
import { TastingConcierge } from './components/TastingConcierge';
import { ChampagneFormat, ChampagneProduct } from './data/champagnes';

const BAG_STORAGE_KEY = 'maison_doree_cellar_bag_v1';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<ChampagneProduct | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [bagItems, setBagItems] = useState<BagItem[]>(() => {
    try {
      const saved = localStorage.getItem(BAG_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as BagItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [bagItems]);

  const handleAddToBag = (
    product: ChampagneProduct,
    format: ChampagneFormat,
    qty: number
  ) => {
    setBagItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.product.id === product.id && item.format.label === format.label
      );
      if (existingIdx > -1) {
        return prev.map((item, idx) =>
          idx === existingIdx
            ? {
                ...item,
                quantity: Math.min(
                  format.bottlesRemaining,
                  item.quantity + qty
                ),
              }
            : item
        );
      }
      return [...prev, { product, format, quantity: qty }];
    });
  };

  const handleUpdateQty = (
    productId: string,
    formatLabel: string,
    delta: number
  ) => {
    setBagItems((prev) =>
      prev
        .map((item) => {
          if (
            item.product.id === productId &&
            item.format.label === formatLabel
          ) {
            const nextQty = item.quantity + delta;
            if (nextQty <= 0) return null;
            return {
              ...item,
              quantity: Math.min(item.format.bottlesRemaining, nextQty),
            };
          }
          return item;
        })
        .filter((item): item is BagItem => item !== null)
    );
  };

  const handleRemoveItem = (productId: string, formatLabel: string) => {
    setBagItems((prev) =>
      prev.filter(
        (item) =>
          !(item.product.id === productId && item.format.label === formatLabel)
      )
    );
  };

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1C1A17]">
      <Navbar
        bagCount={totalBagCount}
        onOpenBag={() => setIsBagOpen(true)}
      />

      <main>
        <HeroSection />
        <CellarGrid
          onSelectProduct={(product) => setSelectedProduct(product)}
          onAddToBag={handleAddToBag}
        />
        <HeritageSection />
        <TastingConcierge />
      </main>

      <Footer />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={(product, format, qty) => {
          handleAddToBag(product, format, qty);
          setIsBagOpen(true);
        }}
      />

      <CellarBagDrawer
        isOpen={isBagOpen}
        items={bagItems}
        onClose={() => setIsBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setBagItems([])}
      />
    </div>
  );
}
