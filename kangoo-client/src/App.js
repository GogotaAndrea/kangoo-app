import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Login from './Login';
import Reservations from './KangooReservations';
import Navbar from './Navbar';
import PrivateRoute from './PrivateRoute';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/reservari"
          element={
            <PrivateRoute>
              <Reservations />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
