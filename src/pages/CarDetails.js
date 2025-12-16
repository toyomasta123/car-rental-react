import React from "react";
import { useParams } from "react-router-dom";

const cars = [
  { id: 1, name: "Toyota Corolla", price: 50 },
  { id: 2, name: "Honda Civic", price: 60 },
  { id: 3, name: "BMW X5", price: 120 }
];

function CarDetails() {
  const { id } = useParams();
  const car = cars.find(c => c.id === parseInt(id));

  if (!car) {
    return <h2>Car not found</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>{car.name}</h2>
      <p>Price per day: ${car.price}</p>
      <button>Rent This Car</button>
    </div>
  );
}

export default CarDetails;
