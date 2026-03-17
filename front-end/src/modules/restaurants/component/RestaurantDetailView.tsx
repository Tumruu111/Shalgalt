import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useRestaurant } from "../hooks/useRestaurant";

const RestaurantDetailView = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: restaurant, isLoading, isError } = useRestaurant(id!);

  if (isLoading) {
    return <p className="p-6">Loading...</p>;
  }

  if (isError || !restaurant) {
    return (
      <div className="p-6 text-center">
        <p className="text-red-500">Restaurant not found</p>
        <Button onClick={() => navigate(-1)}>Go Back</Button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <Button variant="ghost" onClick={() => navigate(-1)}>
        ← Back
      </Button>

      <h1 className="text-3xl font-bold mt-4">{restaurant.name}</h1>

      <p className="text-muted-foreground mt-2">
        {restaurant.cuisine} • {restaurant.borough}
      </p>

      <div className="mt-4">
        <h2 className="font-semibold">Address</h2>
        <p>
          {restaurant.address.building} {restaurant.address.street}
        </p>
        <p>ZIP: {restaurant.address.zipcode}</p>
      </div>

      <div className="mt-6">
        <h2 className="font-semibold mb-2">Grades</h2>

        {restaurant.grades?.length ? (
          <ul className="space-y-2">
            {restaurant.grades.map((g, i) => (
              <li key={i} className="border p-2 rounded">
                <p>Grade: {g.grade}</p>
                <p>Score: {g.score}</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(g.date).toLocaleDateString()}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p>No grades available</p>
        )}
      </div>
    </div>
  );
};

export default RestaurantDetailView;
