import React from 'react';
import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import Activities from './components/Activities';
import Leaderboard from './components/Leaderboard';
import Teams from './components/Teams';
import Users from './components/Users';
import Workouts from './components/Workouts';
import './App.css';

function App() {
  return (
    <div className="app-shell py-4">
      <div className="container">
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div>
              <h1 className="display-6 mb-1">Octofit Tracker</h1>
              <p className="text-secondary mb-0">Track users, teams, activities, workouts, and leaderboard stats.</p>
            </div>
            <a className="btn btn-outline-primary" href="/" role="button">Dashboard Home</a>
          </div>
        </div>

        <nav className="navbar navbar-expand-lg navbar-light bg-white border rounded-3 px-3 mb-4 shadow-sm">
          <span className="navbar-brand fw-semibold">Navigate</span>
          <ul className="navbar-nav nav-pills gap-2">
            <li className="nav-item">
              <NavLink className="nav-link" to="/users">Users</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/teams">Teams</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/activities">Activities</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/leaderboard">Leaderboard</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/workouts">Workouts</NavLink>
            </li>
          </ul>
        </nav>

        <Routes>
          <Route path="/" element={<Navigate to="/users" replace />} />
          <Route path="/users" element={<Users />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/workouts" element={<Workouts />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
