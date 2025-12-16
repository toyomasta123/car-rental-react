import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>Car Rental Application</h1>
      <p>Welcome to our simple car rental service.</p>

      <Link to="/cars">
        <button style={{ padding: "10px 20px", fontSize: "16px" }}>
          View Available Cars
        </button>
      </Link>
    </div>
  );
}

export default Home;
