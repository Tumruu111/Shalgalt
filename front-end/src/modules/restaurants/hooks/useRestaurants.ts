import { useQuery } from "@tanstack/react-query";
import { getRestaurants } from "@/services/api";
import type { RestaurantsResponse } from "@/types/restaurant";
import type { GetRestaurantParams } from "@/services/api";

export const useRestaurants = (params: GetRestaurantParams) => {
  return useQuery<RestaurantsResponse>({
    queryKey: ["restaurants", params],
    queryFn: () => getRestaurants(params),
  });
};
