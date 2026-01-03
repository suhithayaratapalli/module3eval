import { useParams, useNavigate } from "react-router-dom";
import { getRestaurants, saveRestaurants } from "../utils/storage";
import { useState } from "react";

function UpdateRestaurant() {
  const { id } = useParams();
  const navigate = useNavigate();
  const restaurants = getRestaurants();
  const restaurant = restaurants.find(r => r.restaurantID === Number(id));

  const [name, setName] = useState(restaurant.restaurantName);

  const update = () => {
    if (!window.confirm("Are you sure you want to update?")) return;

    const updated = restaurants.map(r =>
      r.restaurantID === Number(id)
        ? { ...r, restaurantName: name }
        : r
    );

    saveRestaurants(updated);
    alert("Updated successfully");
    navigate("/admin/dashboard");
  };

  return (
    <div>
      <h2>Update Restaurant</h2>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={update}>Update</button>
    </div>
  );
}

export default UpdateRestaurant;
