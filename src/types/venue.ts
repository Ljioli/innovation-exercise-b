export interface BaseVenue {
  id: number | null;
  name: string;
  address: string;
  openingHours: string;
  description: string;
  phone: string;
  type: string;
  image: string;
}

export interface VenueFormData extends BaseVenue {
  operator: string;
  year: string;
  area: string;
  landArea: string;
  venueArea: string;
  outerArea: string;
  coreFreeArea: string;
  outerFreeCount: number;
  coreArea: string;
  coreAreaFree: string;
  coreFreeCount: number;
  seatNum: number;
  superior: string;
  hasOutdoorArea: string;
  typeDetail: string[];
}

export type Venue = BaseVenue & {
  id: number;
};