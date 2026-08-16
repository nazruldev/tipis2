export type Outlet = {
  id: string;
  name: string;
  city?: string | null;
  address1?: string | null;
};

export type Product = {
  id: string;
  productId: string;
  title: string;
  handle: string;
  type: string | null;
  category: string;
  collectionHandles: string[];
  price: number;
  priceMin: number;
  priceMax: number;
  discount: number;
  available: boolean;
  stockStatus: string | null;
  image: string | null;
  originalImage?: string | null;
  nobgImage?: string | null;
  studioImage?: string | null;
  sourceImage?: string | null;
  description: string | null;
  url: string;
  brand?: string | null;
  producer?: string | null;
  originCountry?: string | null;
  originRegion?: string | null;
  alcoholPercent?: number | null;
  volumeMl?: number | null;
  style?: string | null;
  tastingNotes?: string | null;
  serveSuggestion?: string | null;
  confidence?: string | null;
  sourceSite?: string | null;
  sourcePageUrl?: string | null;
  sourceImageUrl?: string | null;
  scrapeApiUrl?: string | null;
  imageMime?: string | null;
  imageBase64?: string | null;
};

export type ScrapeMeta = {
  scrapedAt: string;
  source: string;
  sourceSite?: string | null;
  scrapeApiUrl?: string | null;
  outlet: Outlet | null;
  counts: Record<string, number>;
  total: number;
};

export type Catalog = {
  meta: ScrapeMeta;
  products: Product[];
};
