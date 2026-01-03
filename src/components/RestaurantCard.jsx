function RestaurantCard({ data, isAdmin, onDelete, onUpdate }) {
  return (
    <div style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
      <img src={data.image} alt="" width="200" />
      <h3>{data.restaurantName}</h3>
      <p>{data.address}</p>
      <p>{data.type}</p>
      <p>Parking: {data.parkingLot ? "Yes" : "No"}</p>

      {isAdmin && (
        <>
          <button onClick={() => onUpdate(data.restaurantID)}>Update</button>
          <button onClick={() => onDelete(data.restaurantID)}>Delete</button>
        </>
      )}
    </div>
  );
}

export default RestaurantCard;
