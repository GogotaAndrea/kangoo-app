import React from 'react';
import { Navigate } from 'react-router-dom';

export default function PrivateRoute({ children }) {
  const user = JSON.parse(localStorage.getItem('user'));

  if (!user) {
    // Dacă nu e logat, redirecționează către login
    return <Navigate to="/login" replace />;
  }

  // Dacă e logat, afișează copilul
  return children;
}
