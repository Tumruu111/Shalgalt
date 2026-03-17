export interface Restaurant {
  restaurant_id: number;
  name: string;
  borough: string;
  cuisine: string;
  address: {
    building: string;
    street: string;
    zipcode: number;
    coord: [number, number];
  };
  grades?: {
    date: string;
    grade: string;
    score: number;
  }[];
}

export interface RestaurantsResponse {
  restaurants: Restaurant[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
