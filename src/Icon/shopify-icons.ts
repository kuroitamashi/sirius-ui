import rawShopifyIcons from './shopify-redesign-icons.json';

export interface ShopifyIconEntry {
  viewBox: string;
  inner: string;
  isNewRedesign: boolean;
}

export const SHOPIFY_REDESIGN_ICONS = rawShopifyIcons as Record<string, ShopifyIconEntry>;

