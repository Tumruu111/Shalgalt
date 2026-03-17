import { useQuery } from "@tanstack/react-query";
import type { Restaurant } from "@/types/restaurant";
import { getRestaurant } from "@/services/api";

export const useRestaurant = (id: string | number) => {
  return useQuery<Restaurant>({
    queryKey: ["restaurant", id],
    queryFn: () => getRestaurant(String(id)),
    enabled: !!id,
  });
};
