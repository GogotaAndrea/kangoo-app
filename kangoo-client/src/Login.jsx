import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  // Redirect dacă userul este deja logat
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      navigate("/reservari"); // sau orice altă pagină vrei să-l trimiți
    }
  }, [navigate]);

  const handleLogin = (e) => {
    e.preventDefault();
    localStorage.setItem("user", JSON.stringify({ name, email }));
    navigate("/reservari");
  };

  return (
    <div className="container mt-5">
      <h2>Autentificare</h2>
      <form onSubmit={handleLogin} className="row g-3">
        <div className="col-md-6">
          <input
            type="text"
            className="form-control"
            placeholder="Nume"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="col-md-6">
          <input
            type="email"
            className="form-control"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="col-12">
          <button type="submit" className="btn btn-primary">
            Intră în cont
          </button>
        </div>
      </form>
    </div>
  );
}
