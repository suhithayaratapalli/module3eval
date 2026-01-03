import { useState, useEffect } from "react";
import { getRestaurants, saveRestaurants } from "../utils/storage";
import RestaurantCard from "../components/RestaurantCard";
import { useNavigate } from "react-router-dom";

const IMAGE_URL =
  "https://coding-platform.s3.amazonaws.com/dev/lms/tickets/7524df6e-46fa-4506-8766-eca8da47c2f1/2izhqnTaNLdenHYF.jpeg";

function AdminDashboard() {
  const [restaurants, setRestaurants] = useState([]);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [type, setType] = useState("");
  const [parkingLot, setParkingLot] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    setRestaurants(getRestaurants());
  }, []);

  const addRestaurant = () => {
    if (!name || !address || !type || parkingLot === "") {
      alert("Fill all fields");
      return;
    }

    const newItem = {
      restaurantID: Date.now(),
      restaurantName: name,
      address,
      type,
      parkingLot: parkingLot === "true",
      image: IMAGE_URL,
    };

    const updated = [...restaurants, newItem];
    saveRestaurants(updated);
    setRestaurants(updated);

    setName("");
    setAddress("");
    setType("");
    setParkingLot("");

    alert("Restaurant added successfully");
  };

  const deleteRestaurant = (id) => {
    if (!window.confirm("Are you sure you want to delete?")) return;
    const updated = restaurants.filter((r) => r.restaurantID !== id);
    saveRestaurants(updated);
    setRestaurants(updated);
    alert("Deleted successfully");
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>

      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} />

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="">Select Type</option>
        <option>Rajasthani</option>
        <option>Gujarati</option>
        <option>Mughlai</option>
        <option>Jain</option>
        <option>Thai</option>
        <option>North Indian</option>
        <option>South Indian</option>
      </select>

      <select value={parkingLot} onChange={(e) => setParkingLot(e.target.value)}>
        <option value="">Parking?</option>
        <option value="true">Yes</option>
        <option value="false">No</option>
      </select>

      <button onClick={addRestaurant}>Add</button>

      {restaurants.map((r) => (
        <RestaurantCard
          key={r.restaurantID}
          data={r}
          isAdmin={true}
          onDelete={deleteRestaurant}
          onUpdate={(id) => navigate(`/admin/restaurants/update/${id}`)}
        />
      ))}
    </div>
  );
}

export default AdminDashboard;
