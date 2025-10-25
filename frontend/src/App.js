import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-toastify/dist/ReactToastify.css';

import { AuthProvider } from './contexts/AuthContext';
// import { SocketProvider } from './contexts/SocketContext';
import AppNavbar from './components/Navbar';
import HomePage from './components/HomePage';
import Login from './components/Login';
import Register from './components/Register';
import ErrorHandlingTest from './components/ErrorHandlingTest';
import CustomerDashboard from './components/CustomerDashboard';
import MechanicDashboard from './components/MechanicDashboard';
import AdminDashboard from './components/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      {/* Temporarily disabled SocketProvider to prevent WebSocket loop */}
      {/* <SocketProvider> */}
        <Router>
          <div className="App">
            <AppNavbar />
            <div className="container-fluid">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/error-test" element={<ErrorHandlingTest />} />
                
                <Route 
                  path="/dashboard/customer" 
                  element={
                    <ProtectedRoute role="CUSTOMER">
                      <CustomerDashboard />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/dashboard/mechanic" 
                  element={
                    <ProtectedRoute role="MECHANIC">
                      <MechanicDashboard />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/dashboard/admin" 
                  element={
                    <ProtectedRoute role="ADMIN">
                      <AdminDashboard />
                    </ProtectedRoute>
                  } 
                />
              </Routes>
            </div>
            <ToastContainer
              position="top-right"
              autoClose={5000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
            />
          </div>
        </Router>
      {/* </SocketProvider> */}
    </AuthProvider>
  );
}

export default App;
