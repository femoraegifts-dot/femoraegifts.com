/**
 * Demo data for the cinematic ID card builder.
 *
 * Everything here is a PLACEHOLDER: demo prices, demo palettes and demo
 * visuals. The shapes mirror the backend contract (`PriceQuote`) so the UI can
 * be swapped to server-driven data later without changing the components.
 */

export interface CardPalette {
  accent: string;
  accentRgb: string;
  bg: string;
  bgSoft: string;
  glow: string;
  cardFrom: string;
  cardTo: string;
  textOnAccent: string;
}

export interface IdCardModel {
  id: string;
  name: string;
  tier: 'Premium' | 'Medium' | 'Normal';
  basePaise: number;
  tagline: string;
  palette: CardPalette;
}

export interface LanyardOption {
  id: string;
  name: string;
  sizeMm: number;
  priceAdjust: number;
  isDefault: boolean;
  color: string;
  colorSoft: string;
}

export interface NotchOption {
  id: string;
  name: string;
  priceAdjust: number;
  isDefault: boolean;
  kind: 'normal' | 'dog' | 'oval';
}

export interface Slab {
  min: number;
  max: number;
  factor: number;
}

export const slabs: Slab[] = [
  { min: 1, max: 19, factor: 1 },
  { min: 20, max: 49, factor: 0.92 },
  { min: 50, max: 99, factor: 0.85 },
  { min: 100, max: 199, factor: 0.78 },
  { min: 200, max: 499, factor: 0.72 },
  { min: 500, max: 999, factor: 0.66 },
];

const palette = (
  accent: string,
  accentRgb: string,
  bg: string,
  bgSoft: string,
  cardFrom: string,
  cardTo: string,
  textOnAccent = '#0b1008'
): CardPalette => ({
  accent,
  accentRgb,
  bg,
  bgSoft,
  glow: `rgba(${accentRgb}, 0.35)`,
  cardFrom,
  cardTo,
  textOnAccent,
});

export const idCardModels: IdCardModel[] = [
  { id: 'resin', name: 'Resin ID Card', tier: 'Premium', basePaise: 9500, tagline: 'Clear resin finish', palette: palette('#C6F172', '198,241,114', '#0b1008', '#151c10', '#d9f58a', '#7f9448') },
  { id: 'metal', name: 'Metal ID Card', tier: 'Premium', basePaise: 11000, tagline: 'Brushed metal body', palette: palette('#D8DEE3', '216,222,227', '#0d1114', '#171d22', '#c7d0d8', '#6b7782', '#0d1114') },
  { id: 'silicon', name: 'Silicon Holder', tier: 'Medium', basePaise: 4200, tagline: 'Soft-touch holder', palette: palette('#7FD1BE', '127,209,190', '#08130f', '#10221b', '#9fe0cf', '#3b7d6b') },
  { id: 'plate', name: 'Plate Holder', tier: 'Medium', basePaise: 4500, tagline: 'Rigid plate back', palette: palette('#F0C674', '240,198,116', '#14100a', '#221a10', '#f6d99a', '#9c7531') },
  { id: 'parthu', name: 'Parthu Holder', tier: 'Medium', basePaise: 3900, tagline: 'Everyday holder', palette: palette('#A9C4F5', '169,196,245', '#0a1020', '#121a2e', '#c4d7fa', '#5373ad') },
  { id: 'white-double', name: 'ID White Double Side', tier: 'Medium', basePaise: 4800, tagline: 'Print on both sides', palette: palette('#FFFFFF', '255,255,255', '#111111', '#1d1d1d', '#ffffff', '#c9d0d6') },
  { id: 'black-double', name: 'ID Black Double Side', tier: 'Medium', basePaise: 4800, tagline: 'Dark double-sided', palette: palette('#B39DDB', '179,157,219', '#0c0912', '#171123', '#5b4b7a', '#2c2340') },
  { id: 'hut-single', name: 'Hut Single Side', tier: 'Medium', basePaise: 3600, tagline: 'Single-side hut', palette: palette('#F6A88A', '246,168,138', '#140d0a', '#23150f', '#ffc3a8', '#a85d3c') },
  { id: 'hut-double', name: 'Hut Double Side', tier: 'Medium', basePaise: 4000, tagline: 'Double-side hut', palette: palette('#8FD3F4', '143,211,244', '#08131a', '#10222d', '#b6e6fb', '#3f89a9') },
  { id: 'box', name: 'Box Holder', tier: 'Medium', basePaise: 3800, tagline: 'Enclosed protection', palette: palette('#F2F2F2', '242,242,242', '#101010', '#1a1a1a', '#e8ecec', '#a3adad') },
  { id: 'hut-4-corner', name: 'Hut 4 Corner', tier: 'Medium', basePaise: 4200, tagline: 'Four-corner grip', palette: palette('#D7B3E8', '215,179,232', '#120b17', '#1f1329', '#e7c9f3', '#8a5aa2') },
  { id: 'pvc', name: 'PVC Pouch', tier: 'Normal', basePaise: 1800, tagline: 'Clear everyday pouch', palette: palette('#A7E8BD', '167,232,189', '#08120c', '#102018', '#c4f5d4', '#539b6d') },
  { id: 'milky', name: 'Milky Pouch', tier: 'Normal', basePaise: 2000, tagline: 'Frosted milky finish', palette: palette('#E8E4D9', '232,228,217', '#12110e', '#1e1c17', '#f2eee2', '#b3ac97') },
  { id: 'china-b1', name: 'China Pouch (Vertical B1)', tier: 'Normal', basePaise: 2200, tagline: 'Vertical format', palette: palette('#F3A6B8', '243,166,184', '#150a0e', '#241018', '#ffc2d0', '#a94f66') },
];

export const lanyards: LanyardOption[] = [
  { id: 'lanyard-12', name: '12 mm', sizeMm: 12, priceAdjust: -300, isDefault: false, color: '#7f9448', colorSoft: '#aebf83' },
  { id: 'lanyard-16', name: '16 mm', sizeMm: 16, priceAdjust: 0, isDefault: true, color: '#C6F172', colorSoft: '#e7ecd8' },
  { id: 'lanyard-20', name: '20 mm', sizeMm: 20, priceAdjust: 500, isDefault: false, color: '#FF6A14', colorSoft: '#ffd2b8' },
];

// Demo-only amounts: the owner has not supplied real notch add-ons.
export const notches: NotchOption[] = [
  { id: 'notch-normal', name: 'Normal', priceAdjust: 0, isDefault: true, kind: 'normal' },
  { id: 'notch-dog', name: 'Dog hook', priceAdjust: 200, isDefault: false, kind: 'dog' },
  { id: 'notch-oval', name: 'Oval hook', priceAdjust: 250, isDefault: false, kind: 'oval' },
];

export interface DemoQuote {
  variantName: string;
  quantity: number;
  basePrice: number;
  lanyardAdjustment: number;
  notchAdjustment: number;
  unitPrice: number;
  totalAmount: number;
  advanceAmount: number;
  balanceAmount: number;
  isEnquiryRequired: boolean;
  slab: Slab;
}

export function slabFor(quantity: number): Slab {
  return slabs.find((s) => quantity >= s.min && quantity <= s.max) ?? slabs[slabs.length - 1];
}

export function getDemoQuote(
  model: IdCardModel,
  quantity: number,
  lanyard: LanyardOption,
  notch: NotchOption
): DemoQuote {
  const slab = slabFor(Math.min(quantity, 999));
  const basePrice = Math.round((model.basePaise * slab.factor) / 100) * 100;
  const lanyardAdjustment = lanyard.priceAdjust;
  const notchAdjustment = notch.priceAdjust;
  const unitPrice = basePrice + lanyardAdjustment + notchAdjustment;
  const totalAmount = unitPrice * quantity;
  const advanceAmount = Math.round(totalAmount / 2);
  return {
    variantName: model.name,
    quantity,
    basePrice,
    lanyardAdjustment,
    notchAdjustment,
    unitPrice,
    totalAmount,
    advanceAmount,
    balanceAmount: totalAmount - advanceAmount,
    isEnquiryRequired: quantity >= 1000,
    slab,
  };
}

export const getModel = (id: string) => idCardModels.find((m) => m.id === id) ?? idCardModels[0];
export const getLanyard = (id: string) => lanyards.find((l) => l.id === id) ?? lanyards[1];
export const getNotch = (id: string) => notches.find((n) => n.id === id) ?? notches[0];
