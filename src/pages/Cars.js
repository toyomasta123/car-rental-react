import React from "react";
import { Link } from "react-router-dom";

const cars = [
  { id: 1, name: "Toyota Corolla", price: 50 },
  { id: 2, name: "Honda Civic", price: 60 },
  { id: 3, name: "BMW X5", price: 120 }
];

function Cars() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Available Cars</h2>

      {cars.map(car => (
        <div key={car.id} style={{ marginBottom: "15px" }}>
          <h3>{car.name}</h3>
          <p>Price per day: ${car.price}</p>

          <Link to={`/cars/${car.id}`}>
            View Details
          </Link>
        </div>
      ))}
    </div>
  );
}

export default Cars;
