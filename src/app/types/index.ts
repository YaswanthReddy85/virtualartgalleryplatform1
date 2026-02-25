export interface Artwork {
  id: string;
  title: string;
  artist: string;
  artistId: string;
  year: number;
  medium: string;
  dimensions: string;
  price: number;
  image: string;
  description: string;
  culturalHistory: string;
  period: string;
  style: string;
  location: string;
  status: 'available' | 'sold' | 'on-loan';
  exhibitionId?: string;
  tags: string[];
}

export interface Exhibition {
  id: string;
  title: string;
  description: string;
  curatorId: string;
  curatorName: string;
  startDate: string;
  endDate: string;
  artworkIds: string[];
  theme: string;
  status: 'upcoming' | 'active' | 'completed';
}

export interface Sale {
  id: string;
  artworkId: string;
  buyerId: string;
  artistId: string;
  price: number;
  date: string;
  status: 'pending' | 'completed' | 'cancelled';
}
