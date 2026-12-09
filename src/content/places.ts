/** Places used by the origin map and travel map. Coordinates are decimal degrees. */
export type Place = { id: string; name: string; region: string; lat: number; lon: number };

export const places: Place[] = [
  { id: "chilakaluripet", name: "Chilakaluripet", region: "Andhra Pradesh, India", lat: 16.0892, lon: 80.1672 },
  { id: "hyderabad", name: "Hyderabad", region: "Telangana, India", lat: 17.385, lon: 78.4867 },
  { id: "romeoville", name: "Romeoville", region: "Illinois", lat: 41.6475, lon: -88.0895 },
  { id: "herndon", name: "Herndon", region: "Virginia", lat: 38.9696, lon: -77.3861 },
  { id: "puyallup", name: "Puyallup", region: "Washington", lat: 47.1854, lon: -122.2929 },
  { id: "seattle", name: "Seattle", region: "Washington", lat: 47.6062, lon: -122.3321 },
];

export const placeById = (id: string) => {
  const p = places.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown place: ${id}`);
  return p;
};
