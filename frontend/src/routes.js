import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import ErrorHandlingTest from './components/ErrorHandlingTest';

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<div>Home</div>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/error-test" element={<ErrorHandlingTest />} />
        <Route path="/dashboard" element={<div>Dashboard</div>} />
        <Route path="/services" element={<div>Services</div>} />
        <Route path="/book" element={<div>Book Service</div>} />
        <Route path="/profile" element={<div>Profile</div>} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;

