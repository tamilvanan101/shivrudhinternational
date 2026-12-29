/**
 * Places on the origin map. Each pin links to the product it is known for.
 * Coordinates are the well-known city centres (latitude, longitude in degrees).
 */
export interface OriginPin {
  name: string;
  lat: number;
  lon: number;
  /** Product page the pin links to. */
  slug: string;
  /** Short product name shown next to the place. */
  product: string;
  /** Which side of the pin the label sits on. */
  side: 'left' | 'right';
}

export const ORIGIN_PINS: OriginPin[] = [
  { name: 'Madurai', lat: 9.9252, lon: 78.1198, slug: 'jasmine', product: 'Jasmine', side: 'right' },
  { name: 'Erode', lat: 11.341, lon: 77.7172, slug: 'turmeric', product: 'Turmeric', side: 'left' },
  { name: 'Salem', lat: 11.6643, lon: 78.146, slug: 'turmeric', product: 'Turmeric', side: 'right' },
];

/** Plain place names drawn faintly on the map for context. */
export const MAP_LABELS: { text: string; lat: number; lon: number; italic?: boolean }[] = [
  { text: 'KERALA', lat: 9.2, lon: 76.45 },
  { text: 'KARNATAKA', lat: 13.1, lon: 75.9 },
  { text: 'ANDHRA PRADESH', lat: 13.95, lon: 79.0 },
  { text: 'Bay of Bengal', lat: 10.6, lon: 80.85, italic: true },
  { text: 'Indian Ocean', lat: 7.85, lon: 78.4, italic: true },
];
