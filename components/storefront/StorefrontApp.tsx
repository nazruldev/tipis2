'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Product, CartItem, FilterState, Testimonial } from '@/lib/storefront-types';
import { STOREFRONT_CATEGORIES, TESTIMONIALS } from '@/lib/storefront-data';
import { Navbar } from '@/components/storefront/Navbar';
import { SearchModal } from '@/components/storefront/SearchModal';
import { HeroBanner } from '@/components/storefront/HeroBanner';
import { FilterBar } from '@/components/storefront/FilterBar';
import { ProductCard } from '@/components/storefront/ProductCard';
import { AddToCartModal } from '@/components/storefront/AddToCartModal';
import { CartDrawer } from '@/components/storefront/CartDrawer';
import { CheckoutModal } from '@/components/storefront/CheckoutModal';
import { TestimonialsSection } from '@/components/storefront/TestimonialsSection';
import { FAQSection } from '@/components/storefront/FAQSection';
import { AgeGateModal } from '@/components/storefront/AgeGateModal';
import { PwaInstallModal } from '@/components/storefront/PwaInstallModal';
import { FloatingCartButton } from '@/components/storefront/FloatingCartButton';
import { Footer } from '@/components/storefront/Footer';
import { StorePolicies } from '@/components/storefront/StorePolicies';
import { ProductDetail } from '@/components/storefront/ProductDetail';
import { Wine, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useRouter } from 'next/navigation';
import { categoryPath, productPath } from '@/lib/seo';

const HOME_PRODUCT_LIMIT = 20;

const PROMO_CODES: Record<string, { discountPercent: number; maxDiscount: number }> = {
  CHEERS10: { discountPercent: 10, maxDiscount: 200000 },
  WEEKEND5: { discountPercent: 5, maxDiscount: 100000 },
  VIP20: { discountPercent: 20, maxDiscount: 500000 },
};

export default function StorefrontApp({
  mode = 'home',
  initialCategory,
  initialProducts = [],
  initialProduct,
  relatedProducts = [],
}: {
  mode?: 'home' | 'catalog' | 'policies' | 'product';
  initialCategory?: string;
  initialProducts?: Product[];
  initialProduct?: Product;
  relatedProducts?: Product[];
}) {
  const { t } = useLanguage();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [loading, setLoading] = useState(initialProducts.length === 0);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [appliedPromo, setAppliedPromo] = useState<{
    code: string;
    discountPercent: number;
    maxDiscount: number;
  } | null>(null);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(TESTIMONIALS);
  const [filters, setFilters] = useState<FilterState>({
    category:
      initialCategory && STOREFRONT_CATEGORIES.includes(initialCategory) ? initialCategory : 'Semua',
    brand: '',
    origin: '',
    searchQuery: '',
    sortBy: 'popular',
    minAbv: 0,
    maxAbv: 100,
    minPrice: 0,
    maxPrice: 5000000,
    inStockOnly: false,
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem('tipis2_cart_items');
      if (saved) {
        const parsed = JSON.parse(saved) as CartItem[];
        setCartItems(
          parsed.map((item) => ({
            id: item.id,
            product: item.product,
            quantity: item.quantity,
            notes: item.notes,
          })),
        );
      }
      const savedT = localStorage.getItem('tipis2_testimonials');
      if (savedT) setTestimonials(JSON.parse(savedT));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('tipis2_cart_items', JSON.stringify(cartItems));
    } catch {
      // ignore
    }
  }, [cartItems]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (initialProducts.length === 0) setLoading(true);
      try {
        const res = await fetch('/api/products', { cache: 'no-store' });
        const json = await res.json();
        if (!cancelled) setProducts(json.products || []);
      } catch {
        if (!cancelled && initialProducts.length === 0) setProducts([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    return products
      .filter((item) => {
        if (filters.category !== 'Semua' && item.category !== filters.category) return false;
        if (filters.brand && item.brand !== filters.brand) return false;
        if (filters.origin && item.origin !== filters.origin) return false;
        if (item.price < filters.minPrice || item.price > filters.maxPrice) return false;
        if (filters.searchQuery.trim()) {
          const q = filters.searchQuery.toLowerCase();
          const matchesName = item.name.toLowerCase().includes(q);
          const matchesBrand = item.brand.toLowerCase().includes(q);
          const matchesCategory = item.category.toLowerCase().includes(q);
          const matchesNotes = item.tasteNotes.some((n) => n.toLowerCase().includes(q));
          if (!matchesName && !matchesBrand && !matchesCategory && !matchesNotes) return false;
        }
        if (item.abv < filters.minAbv || item.abv > filters.maxAbv) return false;
        if (filters.inStockOnly && !item.inStock) return false;
        return true;
      })
      .sort((a, b) => {
        const aOut = !a.inStock || a.stockCount <= 0;
        const bOut = !b.inStock || b.stockCount <= 0;
        if (aOut !== bOut) return aOut ? 1 : -1;
        if (filters.sortBy === 'price-asc') return a.price - b.price;
        if (filters.sortBy === 'price-desc') return b.price - a.price;
        if (filters.sortBy === 'abv-desc') return b.abv - a.abv;
        if (filters.sortBy === 'abv-asc') return a.abv - b.abv;
        if (filters.sortBy === 'rating') return b.rating - a.rating;
        if (filters.sortBy === 'name-asc') return a.name.localeCompare(b.name);
        if (filters.sortBy === 'name-desc') return b.name.localeCompare(a.name);
        return b.reviewCount - a.reviewCount;
      });
  }, [filters, products]);

  const previewProducts = useMemo(
    () => (mode === 'home' ? filteredProducts.slice(0, HOME_PRODUCT_LIMIT) : filteredProducts),
    [filteredProducts, mode],
  );

  const catalogBrands = useMemo(() => {
    return [...new Set(products.map((item) => item.brand).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  }, [products]);

  const catalogOrigins = useMemo(() => {
    return [...new Set(products.map((item) => item.origin).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  }, [products]);

  const featuredHeroProducts = useMemo(() => {
    const pick = (category: string) =>
      products.find((p) => p.category === category && p.image && p.inStock) ||
      products.find((p) => p.category === category && p.image) ||
      null;

    const selected: Product[] = [];
    for (const category of ['Vodka', 'Whiskey', 'Wine', 'Beer', 'Gin']) {
      const item = pick(category);
      if (item) selected.push(item);
      if (selected.length >= 2) break;
    }

    if (selected.length < 2) {
      for (const item of products) {
        if (selected.some((p) => p.id === item.id)) continue;
        if (!item.image) continue;
        selected.push(item);
        if (selected.length >= 2) break;
      }
    }

    return selected;
  }, [products]);

  const totalCartCount = useMemo(
    () => cartItems.reduce((acc, item) => acc + item.quantity, 0),
    [cartItems],
  );

  const totalCartPrice = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  }, [cartItems]);

  const handleOpenProductModal = (product: Product) => {
    setSelectedProduct(product);
    setIsAddModalOpen(true);
  };

  const handleAddToCart = (product: Product, quantity: number, notes: string) => {
    const newItem: CartItem = {
      id: `${product.id}-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      product,
      quantity,
      notes: notes.trim(),
    };
    setCartItems((prev) => [...prev, newItem]);
    setToastMessage(`✓ ${quantity}x ${product.name} ${t.addedToCartSuccess}`);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleUpdateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== itemId));
      return;
    }
    setCartItems((prev) => prev.map((item) => (item.id === itemId ? { ...item, quantity: newQuantity } : item)));
  };

  const handleApplyPromo = (code: string): boolean => {
    if (PROMO_CODES[code]) {
      setAppliedPromo({ code, ...PROMO_CODES[code] });
      return true;
    }
    return false;
  };

  const handleAddTestimonial = (newT: Omit<Testimonial, 'id' | 'date' | 'verified'>) => {
    const fresh: Testimonial = { ...newT, id: `custom-${Date.now()}`, date: 'Baru saja', verified: true };
    const updated = [fresh, ...testimonials];
    setTestimonials(updated);
    try {
      localStorage.setItem('tipis2_testimonials', JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleResetFilters = () => {
    setFilters({
      category: 'Semua',
      brand: '',
      origin: '',
      searchQuery: '',
      sortBy: 'popular',
      minAbv: 0,
      maxAbv: 100,
      minPrice: 0,
      maxPrice: 5000000,
      inStockOnly: false,
    });
    if (mode === 'catalog') router.push('/katalog');
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col selection:bg-[#C5A059]/30 selection:text-[#C5A059] overflow-x-hidden">
      <AgeGateModal />
      <Navbar
        cartCount={totalCartCount}
        cartTotal={totalCartPrice}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
      />
      {mode === 'home' && (
      <HeroBanner
        onExploreClick={() => router.push('/katalog')}
        onFilterCategory={(cat) => {
          router.push(categoryPath(cat));
        }}
        featuredProducts={featuredHeroProducts}
      />
      )}

      {mode === 'policies' ? (
        <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12">
          <StorePolicies />
        </main>
      ) : mode === 'product' && initialProduct ? (
        <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12 space-y-10">
          <ProductDetail product={initialProduct} onAddToCart={handleOpenProductModal} />
          {relatedProducts.length > 0 && (
            <section>
              <h2 className="font-serif text-xl sm:text-2xl text-white mb-5">
                {t.collectionTitle} {initialProduct.category}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-6">
                {relatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} onSelectProduct={handleOpenProductModal} />
                ))}
              </div>
            </section>
          )}
        </main>
      ) : (
      <main id="catalog-section" className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-5 sm:mb-8 gap-3 sm:gap-4">
          <div>
            {mode === 'catalog' && (
              <button
                type="button"
                onClick={() => router.push('/')}
                className="flex items-center gap-1.5 text-[11px] text-white/50 hover:text-[#C5A059] mb-3 uppercase tracking-widest"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                {t.backHome}
              </button>
            )}
            <div className="flex items-center gap-2 text-[10px] font-semibold text-[#C5A059] uppercase tracking-widest mb-1.5">
              <Wine className="w-3.5 h-3.5" />
              <span>{mode === 'catalog' ? t.fullCatalogBadge : t.catalogBadge}</span>
            </div>
            <h2 className="font-serif text-xl sm:text-3xl font-normal text-white">
              {mode === 'catalog'
                ? filters.category === 'Semua'
                  ? t.fullCatalogTitle
                  : `${t.collectionTitle} ${filters.category}`
                : t.homePicksTitle}
            </h2>
            <p className="text-xs sm:text-sm text-white/50 mt-1">
              {mode === 'catalog' ? t.catalogSubtitle : t.homePicksSubtitle}
            </p>
          </div>
          <div className="text-[11px] sm:text-xs text-white/50 bg-[#121212] border border-white/5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-2xl self-start sm:self-auto">
            {t.showingLabel}{' '}
            <strong className="text-[#C5A059] font-medium">
              {mode === 'home' ? previewProducts.length : filteredProducts.length}
            </strong>{' '}
            {t.productsLabel}
            {mode === 'home' && products.length > HOME_PRODUCT_LIMIT ? ` / ${products.length}` : ''}
          </div>
        </div>

        {mode === 'catalog' && (
          <FilterBar
            filters={filters}
            onFilterChange={(newFilters) => {
              setFilters((prev) => ({ ...prev, ...newFilters }));
              if (newFilters.category) {
                router.push(categoryPath(newFilters.category));
              }
            }}
            onResetFilters={handleResetFilters}
            categories={STOREFRONT_CATEGORIES}
            brands={catalogBrands}
            origins={catalogOrigins}
            totalResults={filteredProducts.length}
          />
        )}

        {loading ? (
          <p className="text-sm text-white/50 py-16 text-center">Memuat katalog...</p>
        ) : previewProducts.length === 0 ? (
          <div className="text-center py-20 bg-[#121212] rounded-3xl border border-white/5 p-8 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto text-white/40">
              <Wine className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-xl text-white">{t.noProductsMatch}</h3>
            <p className="text-xs text-white/50 max-w-sm mx-auto">{t.noProductsDesc}</p>
            <button
              onClick={handleResetFilters}
              className="bg-[#C5A059] hover:bg-[#B38F4D] text-black font-semibold px-6 py-3 rounded-2xl text-xs uppercase tracking-wider transition-colors"
            >
              {t.showAllDrinksBtn}
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-6">
              {previewProducts.map((product) => (
                <ProductCard key={product.id} product={product} onSelectProduct={handleOpenProductModal} />
              ))}
            </div>
            {mode === 'home' && (
              <div className="flex justify-center mt-10">
                <button
                  type="button"
                  onClick={() => router.push('/katalog')}
                  className="flex items-center gap-2 bg-[#C5A059] hover:bg-[#B38F4D] text-black font-semibold px-7 py-3.5 rounded-full text-xs uppercase tracking-widest transition-all"
                >
                  <span>{t.viewAllProducts}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        )}
      </main>
      )}

      {mode === 'home' && (
        <TestimonialsSection testimonials={testimonials} onAddTestimonial={handleAddTestimonial} />
      )}
      {mode === 'home' && <FAQSection />}
      <Footer />

      <AddToCartModal
        product={selectedProduct}
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddToCart={handleAddToCart}
      />
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={products}
        onSelectProduct={(product) => {
          setIsSearchOpen(false);
          router.push(productPath(product));
        }}
      />
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={(id) => setCartItems((prev) => prev.filter((item) => item.id !== id))}
        onClearCart={() => setCartItems([])}
        onProceedCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        appliedPromo={appliedPromo}
        onApplyPromo={handleApplyPromo}
        onRemovePromo={() => setAppliedPromo(null)}
      />
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        appliedPromo={appliedPromo}
        onClearCart={() => setCartItems([])}
      />
      <PwaInstallModal />
      <FloatingCartButton
        totalItems={totalCartCount}
        totalPrice={totalCartPrice}
        onOpenCart={() => setIsCartOpen(true)}
      />
      {toastMessage && (
        <div className="fixed top-[4.75rem] sm:top-24 left-3 right-3 sm:left-auto sm:right-5 z-50 animate-in slide-in-from-top-3 duration-200">
          <div className="bg-[#161616] border border-[#C5A059]/40 text-white text-xs sm:text-sm font-medium px-3 sm:px-4 py-2.5 sm:py-3 rounded-2xl shadow-2xl flex items-center gap-2.5">
            <CheckCircle className="w-4 h-4 text-[#C5A059] shrink-0" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
    </div>
  );
}
