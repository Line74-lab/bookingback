export interface venueType {
  name: string;
  location: string;
  imageUrl: string;
}

export interface Service {
  name: string;
  imageUrl: string;
  description?: string;
  price: number;
  duration: number;
}

export interface Service {
  name: string;
  description?: string;
  price: number;
  duration: number;
  venueId: number;
  imageUrl: string;
}
