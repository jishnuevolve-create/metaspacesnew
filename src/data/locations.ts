/**
 * All 46 Bangalore localities from metaspaces.in/locations.html, in the original order.
 * The first 20 carry neighbourhood-specific descriptions on the live site; the rest share
 * a generic line there, so they are rendered as a compact list (no thin duplicate copy).
 */
export interface Locality { name: string; note?: string }

export const FEATURED_LOCALITIES: Locality[] = [
  { name: 'KR Puram', note: 'KR Puram & nearby East Bangalore apartments and independent homes.' },
  { name: 'Whitefield', note: 'IT-corridor apartments and villas around Whitefield and ITPL.' },
  { name: 'Hennur', note: 'Fast-growing Hennur Road communities and gated layouts.' },
  { name: 'Sarjapur Road', note: 'Premium apartments and villas along Sarjapur Road.' },
  { name: 'Marathahalli', note: 'Compact and family apartments around Marathahalli.' },
  { name: 'Electronic City', note: 'Homes for professionals across Electronic City Phase 1 & 2.' },
  { name: 'HSR Layout', note: 'Stylish apartments and independent homes in HSR Layout.' },
  { name: 'JP Nagar', note: 'Established South Bangalore homes in and around JP Nagar.' },
  { name: 'Indiranagar', note: 'Premium central Bangalore apartments and bungalows.' },
  { name: 'Koramangala', note: 'High-end apartments and villas in Koramangala.' },
  { name: 'Yelahanka', note: 'New developments and villas around Yelahanka.' },
  { name: 'Hebbal', note: 'Lakeside apartments and gated homes near Hebbal.' },
  { name: 'Kalyan Nagar', note: 'Family homes across Kalyan Nagar and HRBR Layout.' },
  { name: 'Horamavu', note: 'Growing residential pockets around Horamavu.' },
  { name: 'TC Palya', note: 'Independent houses and apartments near TC Palya.' },
  { name: 'Margondanahalli', note: 'Emerging East Bangalore homes around Margondanahalli.' },
  { name: 'Bellandur', note: 'Lakeside high-rises and gated communities in Bellandur.' },
  { name: 'Manyata Tech Park', note: 'Homes for professionals near the Manyata Tech Park belt.' },
  { name: 'Devanahalli', note: 'Villas and plots near Devanahalli and the airport corridor.' },
  { name: 'Bangalore East', note: 'Complete coverage across the wider Bangalore East region.' },
];

export const MORE_LOCALITIES: string[] = [
  'Banaswadi', 'Ramamurthy Nagar', 'CV Raman Nagar', 'Kadugodi', 'Varthur', 'Brookefield', 'Kundalahalli', 'Mahadevapura',
  'Hoodi', 'Bommanahalli', 'BTM Layout', 'Jayanagar', 'Banashankari', 'Rajajinagar', 'Malleshwaram', 'Basavanagudi',
  'RT Nagar', 'Frazer Town', 'Cooke Town', 'Kammanahalli', 'Thanisandra', 'Jakkur', 'Nagawara', 'Hosa Road', 'Bannerghatta Road',
];

export const ALL_LOCALITIES = [...FEATURED_LOCALITIES.map((l) => l.name), ...MORE_LOCALITIES];

/** Options for the "project location" select (old form list + full coverage). */
export const LOCATION_OPTIONS = [...ALL_LOCALITIES, 'Other Bangalore', 'Outside Bangalore'];

export const localityAnchor = (name: string) => 'area-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
