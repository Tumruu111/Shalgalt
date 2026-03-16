import type { Restaurant, RestaurantsResponse } from "../types/restaurant";

const BASE_URL = "http://localhost:3000/api";

const getHeaders = (): Record<string, string> => {
  const token = localStorage.getItem("auth-token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export interface GetRestaurantParams {
  page?: number;
  limit?: number;
  search?: string;
  genre?: string;
}

export const getRestaurant = async (
  params: GetRestaurantParams = {},
): Promise<RestaurantsResponse> => {
  const query = new URLSearchParams();
  if (params.page) query.set("page", String(params.page));
  if (params.limit) query.set("limit", String(params.limit));
  if (params.search) query.set("search", params.search);
  if (params.genre) query.set("genre", params.genre);

  const res = await fetch(`${BASE_URL}/movies?${query}`, {
    headers: getHeaders(),
  });
  return res.json();
};

export const getMovie = async (id: string): Promise<Restaurant> => {
  const res = await fetch(`${BASE_URL}/movies/${id}`, {
    headers: getHeaders(),
  });
  return res.json();
};
