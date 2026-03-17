import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import RestaurantPage from "@/pages/restaurants/RestaurantPage";
import RestaurantDetailPage from "@/pages/restaurants/RestaurantDetailPage";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RestaurantPage />} />
        <Route path="/restaurant/:id" element={<RestaurantDetailPage />} />
      </Routes>
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;
