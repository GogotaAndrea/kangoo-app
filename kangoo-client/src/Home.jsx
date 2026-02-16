import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  // Pozele în array, să fie organizat mai ușor
  const images = [
    "/kangoo_1.jpg",
    "/kangoo_3.jpg",
    "/kangoo_2.jpg",
    "/kangoo_4.jpg",
  ];

  return (
    <div className="container text-center mt-5">
      <h1>Bine ai venit la Kangoo Jumps!</h1>
      <p>Fă-ți o rezervare rapid și ușor.</p>
      <button
        className="btn btn-primary btn-lg"
        onClick={() => navigate("/login")}
      >
        Rezervă acum
      </button>

      <div
        style={{
          marginTop: "30px",
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        {images.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Kangoo Jumps ${index + 1}`}
            style={{
              maxWidth: "300px",
              height: "auto",
              borderRadius: "10px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
