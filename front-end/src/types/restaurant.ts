export interface Restaurant {
  address: {
    building: string;
    coord: {
      0: number;
      1: number;
    };
    street: string;
    zipcode: number;
  };
  borough: string;
  cuisine: string;
  grades: {
    date: Date;
    grade: string;
    score: number;
  };
  restaurant_id: number;
}

export interface RestaurantsResponse {
  restaurants: Restaurant[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
