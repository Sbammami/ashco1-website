// ============================================================================
//  Live pricing: reads the prices, delivery fee and loyalty discount that are
//  set on the Admin page (Supabase `products` and `settings` tables).
//  Falls back to the defaults in pricing.ts if the database can't be reached.
// ============================================================================
import { useEffect, useState } from 'react';
import { supabase, supabaseReady } from '@/lib/supabase';
import { DEFAULT_PRICING, PRODUCTS, type PricingConfig } from '@/lib/pricing';

interface ProductRow {
  id: string;
  name: string | null;
  price_per_litre: number | null;
  min_litres: number | null;
  max_litres: number | null;
}

interface SettingsRow {
  flat_delivery_fee: number | null;
  returning_discount_rate: number | null;
}

function positive(value: number | null | undefined, fallback: number): number {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

function nonNegative(value: number | null | undefined, fallback: number): number {
  if (value === null || value === undefined) return fallback;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : fallback;
}

// Products in the database have generated ids, so match them by name.
const NAME_PATTERNS: Record<string, RegExp> = {
  diesel: /diesel|\bago\b/i,
  petrol: /petrol|\bpms\b|premium motor spirit/i,
};

function matches(row: ProductRow, productId: string): boolean {
  if (row.id === productId) return true;
  const pattern = NAME_PATTERNS[productId];
  return !!pattern && !!row.name && pattern.test(row.name);
}

let cached: Promise<PricingConfig> | null = null;

async function fetchPricing(): Promise<PricingConfig> {
  if (!supabaseReady) return DEFAULT_PRICING;
  try {
    const [p, s] = await Promise.all([
      supabase.from('products').select('id, name, price_per_litre, min_litres, max_litres'),
      supabase
        .from('settings')
        .select('flat_delivery_fee, returning_discount_rate')
        .eq('id', 'global')
        .maybeSingle(),
    ]);

    const rows = (p.error ? [] : (p.data as ProductRow[] | null)) ?? [];
    const settings = s.error ? null : (s.data as SettingsRow | null);

    const products = PRODUCTS.map((product) => {
      const row = rows.find((r) => matches(r, product.id));
      if (!row) return product;
      return {
        ...product,
        pricePerLitre: positive(row.price_per_litre, product.pricePerLitre),
        minLitres: positive(row.min_litres, product.minLitres),
        maxLitres: positive(row.max_litres, product.maxLitres),
      };
    });

    const rate =
      settings?.returning_discount_rate === null || settings?.returning_discount_rate === undefined
        ? NaN
        : Number(settings.returning_discount_rate);
    return {
      products,
      deliveryFee: nonNegative(settings?.flat_delivery_fee, DEFAULT_PRICING.deliveryFee),
      returningRate:
        Number.isFinite(rate) && rate >= 0 && rate < 1 ? rate : DEFAULT_PRICING.returningRate,
    };
  } catch {
    return DEFAULT_PRICING;
  }
}

/** Current prices. Starts with the defaults and updates once the live values load. */
export function usePricing(): PricingConfig {
  const [pricing, setPricing] = useState<PricingConfig>(DEFAULT_PRICING);
  useEffect(() => {
    let active = true;
    if (!cached) cached = fetchPricing();
    cached.then((value) => {
      if (active) setPricing(value);
    });
    return () => {
      active = false;
    };
  }, []);
  return pricing;
}
