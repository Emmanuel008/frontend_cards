import React, { useState } from 'react';
import { api } from '../api';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await api.login({ email, password });
      onLogin?.({ email });
    } catch (err) {
      alert('Login failed');
    }
  }

  return (
    <div className="page page-login">
      <form className="card form" onSubmit={handleSubmit}>
        <h2 className="form-title">Login</h2>
        <label className="form-label">
          <span>Email</span>
          <input
            className="input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </label>
        <label className="form-label">
          <span>Password</span>
          <input
            className="input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
        </label>
        <button className="btn" type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;


