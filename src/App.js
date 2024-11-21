import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import ProtectedRoute from './components/ProtectedRoute';
import AuthProvider from './components/AuthProvider';
import RolePage from './components/RolePage';
import EmployeeAuth from './components/EmployeeAuth';
import BusinessAuth from './components/BusinessAuth';
import Navbar from './components/navbar';

import Home from './pages/Home';
import Products from './pages/Products';
import Orders from "./pages/Orders"
import Inventory from './pages/Inventory';
import PlaceOrder from './components/PlaceOrder';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/rolePage" element={<RolePage />} />
          <Route path="/employeeAuth" element={<EmployeeAuth />} />
          <Route path="/businessAuth" element={<BusinessAuth />} />
          <Route path="/" element={<ProtectedRoute><><Navbar /><Home /></></ProtectedRoute>} />
          <Route path="/products" element={<ProtectedRoute><><Navbar /><Products /></></ProtectedRoute>} />
          <Route path="/orders" element={<ProtectedRoute><><Navbar /><Orders /></></ProtectedRoute>} />
          <Route path="/inventory" element={<ProtectedRoute><><Navbar /><Inventory /></></ProtectedRoute>} />
          <Route path="/place-order" element={<ProtectedRoute><><Navbar /><PlaceOrder /></></ProtectedRoute>} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
