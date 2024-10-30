import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import AuthProvider from './components/AuthProvider';
import Home from './pages/Home';
import Orders from './pages/Orders';
import Products from './pages/Products';
import Inventory from './pages/Inventory';
import Navbar from './components/navbar';
import Profile from './pages/Profile';
import RolePage from './components/RolePage';
import EmployeeAuth from './components/EmployeeAuth';
import BusinessAuth from './components/BusinessAuth';
import ManageEmployees from './pages/ManageEmployees';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/rolePage" element={<RolePage />} />
          <Route path="/employeeAuth" element={<EmployeeAuth />} />
          <Route path="/businessAuth" element={<BusinessAuth />} />
          <Route path="/" element={<ProtectedRoute><><Navbar /><Home /></></ProtectedRoute>} />
          <Route path="/manage-employees" element={<ProtectedRoute><><Navbar /><Home/><ManageEmployees /></></ProtectedRoute>} />
          <Route path="/products" element={<ProtectedRoute><><Navbar /><Products /></></ProtectedRoute>} />
          <Route path="/orders" element={<ProtectedRoute><><Navbar /><Orders /></></ProtectedRoute>} />
          <Route path="/inventory" element={<ProtectedRoute><><Navbar /><Inventory /></></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><><Navbar /><Profile /></></ProtectedRoute>} />

        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
