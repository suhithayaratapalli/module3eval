import { useEffect, useState } from "react";
import { getRestaurants } from "../utils/storage";
import RestaurantCard from "../components/RestaurantCard";

function CustomerDashboard() {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    setRestaurants(getRestaurants());
  }, []);

  return (
    <div>
      <h2>Customer Dashboard</h2>
      {restaurants.map((r) => (
        <RestaurantCard key={r.restaurantID} data={r} isAdmin={false} />
      ))}
    </div>
  );
}

export default CustomerDashboard;
