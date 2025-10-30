import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import AttendanceForm from './components/AttendanceForm';
import Dashboard from './components/Dashboard';
import './App.css';

function Footer() {
  return (
    <footer className="footer">
      &copy; Attendance Tracker {new Date().getFullYear()} | Developed by Tebello Phoofolo
    </footer>
  );
}

function Home() {
  return (
    <div className="container">
      <h1>Employee Attendance Tracker</h1>
      <nav>
        <Link to="/form">Mark Attendance</Link> | <Link to="/dashboard">View Dashboard</Link>
      </nav>
      <p>Welcome to the Employee Attendance Tracker. Use the links above to navigate to the form or dashboard.</p>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <div className="app-layout">
        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/form" element={
              <div className="container">
                <h1>Employee Attendance Tracker</h1>
                <nav>
                  <Link to="/">Home</Link> | <Link to="/dashboard">View Dashboard</Link>
                </nav>
                <div className="card">
                  <h2>Mark Attendance</h2>
                  <AttendanceForm />
                </div>
              </div>
            } />
            <Route path="/dashboard" element={
              <div className="container">
                <h1>Employee Attendance Tracker</h1>
                <nav>
                  <Link to="/">Home</Link> | <Link to="/form">Mark Attendance</Link>
                </nav>
                <div className="card">
                  <h2>Attendance Dashboard</h2>
                  <Dashboard />
                </div>
              </div>
            } />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}
