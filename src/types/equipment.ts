interface VenueDistribution {
  venueId: number;
  venueName: string;
  quantity: number;
  availableCount: number;
  lastCheck: string;
}

interface Equipment {
  id: number;
  name: string;
  type: 'aerobic' | 'strength' | 'flexibility' | 'balance';
  image: string;
  description: string;
  suitableCrowd: string;
  status: 'normal' | 'damaged';
  venueDistributions: VenueDistribution[];
}

export type { Equipment, VenueDistribution };