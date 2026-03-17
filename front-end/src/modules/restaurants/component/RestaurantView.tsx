import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";

import { useRestaurants } from "../hooks/useRestaurants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const RestaurantsView = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchInput, setSearchInput] = useState(
    searchParams.get("search") ?? "",
  );

  const page = Number(searchParams.get("page") ?? "1");
  const searchQuery = searchParams.get("search") ?? "";

  const { data, isLoading, isError, refetch } = useRestaurants({
    page,
    limit: 12,
    search: searchQuery || undefined,
  });

  const restaurants = data?.restaurants ?? [];
  const totalPages = data?.totalPages ?? 1;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams({
      search: searchInput,
      page: "1",
    });
  };

  const goToPage = (newPage: number) => {
    setSearchParams({
      search: searchQuery,
      page: String(newPage),
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex gap-4 items-center">
          <h1 className="text-xl font-bold">Restaurants</h1>

          <form onSubmit={handleSearch} className="flex gap-2 flex-1 max-w-lg">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" />
              <Input
                placeholder="Search restaurants..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="pl-9"
              />
            </div>
            <Button type="submit">Search</Button>
          </form>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {isError && (
          <div className="text-center mb-6">
            <p className="text-red-500 mb-2">Failed to load restaurants</p>
            <Button onClick={() => refetch()}>Retry</Button>
          </div>
        )}

        {restaurants.length === 0 && !isLoading && (
          <p className="text-center text-muted-foreground py-6">
            No restaurants found.
          </p>
        )}

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {isLoading
            ? Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="h-32 bg-muted animate-pulse rounded-lg"
                />
              ))
            : restaurants.map((r) => (
                <div
                  key={r.restaurant_id}
                  onClick={() => navigate(`/restaurant/${r.restaurant_id}`)}
                  className="border rounded-xl p-4 cursor-pointer hover:shadow-md transition"
                >
                  <h2 className="font-semibold text-lg mb-1">
                    {r.name || "Unnamed Restaurant"}
                  </h2>

                  <Badge variant="secondary">{r.cuisine}</Badge>

                  <p className="text-sm text-muted-foreground mt-2">
                    📍 {r.borough}
                  </p>

                  <p className="text-xs text-muted-foreground mt-1">
                    {r.address?.street}, ZIP {r.address?.zipcode}
                  </p>
                </div>
              ))}
        </div>

        {!isLoading && totalPages > 1 && (
          <div className="flex justify-center gap-4 mt-8">
            <Button
              variant="outline"
              onClick={() => goToPage(page - 1)}
              disabled={page === 1}
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Prev
            </Button>

            <span className="text-sm">
              Page {page} / {totalPages}
            </span>

            <Button
              variant="outline"
              onClick={() => goToPage(page + 1)}
              disabled={page === totalPages}
            >
              Next
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        )}
      </main>
    </div>
  );
};

export default RestaurantsView;
