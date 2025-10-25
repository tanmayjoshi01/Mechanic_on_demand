import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-toastify/dist/ReactToastify.css';
import './styles/App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<div className="container mt-5"><h1>Welcome to Mechanic On Demand</h1></div>} />
        </Routes>
        <ToastContainer />
      </div>
    </Router>
  );
}

export default App;

