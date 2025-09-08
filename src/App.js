import './App.css';
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Card from './components/Card';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

function App() {
  const [route, setRoute] = useState('home'); // 'home' | 'login' | 'dashboard'

  function handleLogin() {
    setRoute('login');
  }

  function handleLoggedIn() {
    setRoute('dashboard');
  }

  return (
    <>
      <Navbar onLoginClick={handleLogin} />
      {route === 'home' && <Card />}
      {route === 'login' && <Login onLogin={handleLoggedIn} />}
      {route === 'dashboard' && <Dashboard />}
    </>
  );
}

export default App;
