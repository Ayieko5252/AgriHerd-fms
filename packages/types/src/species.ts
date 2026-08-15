/**
 * Data-driven species system (spec Section 0.3).
 * A SpeciesProfile is metadata: admins add poultry / dairy / fish / bees / crickets
 * through configuration, never by editing core code. Animals carry a JSON `attributes`
 * bag validated against the active profile's `attributeSchema`.
 */

/** How a species is primarily grouped in the UI/nav. */
export const GROUP_KINDS = ['herd', 'flock', 'pen', 'batch', 'pond', 'hive', 'colony'] as const;
export type GroupKind = (typeof GROUP_KINDS)[number];

/** Primary product lines a species yields — drives which Production sub-modules apply. */
export const PRODUCT_TYPES = [
  'milk',
  'eggs',
  'meat',
  'fiber',
  'honey',
  'aquaculture',
  'breeding-stock',
] as const;
export type ProductType = (typeof PRODUCT_TYPES)[number];

/** Field type for a dynamic attribute in a SpeciesProfile.attributeSchema entry. */
export const ATTR_TYPES = ['string', 'number', 'boolean', 'date', 'enum'] as const;
export type AttrType = (typeof ATTR_TYPES)[number];

export interface SpeciesAttributeDef {
  key: string; // machine key e.g. "combType"
  label: string; // human label e.g. "Comb type"
  type: AttrType;
  required?: boolean;
  unit?: string; // e.g. "kg", "L", "°C"
  options?: string[]; // for type=enum
  min?: number;
  max?: number;
}

export interface SpeciesProfileShape {
  key: string; // "dairy-cattle", "layer-poultry", "tilapia"
  displayName: string; // "Dairy Cattle"
  scientificName?: string;
  groupKind: GroupKind;
  productTypes: ProductType[];
  gestationDays?: number; // enables pregnancy / calving prediction
  attributeSchema: SpeciesAttributeDef[];
  icon?: string; // lucide icon name for nav/cards
}
