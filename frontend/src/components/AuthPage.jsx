import { useState } from 'react';
import api from '../api';

export default function AuthPage({ onAuthed, notify }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', {
        email: form.email,
        password: form.password,
      });
      localStorage.setItem('token', data.token);
      onAuthed(data.user);
    } catch (err) {
      notify(err.response?.data?.message || 'Invalid email or password', 'warning');
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      notify('Password must be at least 6 characters.', 'warning');
      return;
    }
    if (form.password !== form.confirm) {
      notify('Passwords do not match!', 'warning');
      return;
    }
    try {
      await api.post('/auth/register', {
        name: form.name,
        email: form.email,
        password: form.password,
      });
      notify('Account created successfully! Please login.', 'success');
      setMode('login');
    } catch (err) {
      notify(err.response?.data?.message || 'Could not create account', 'warning');
    }
  };

  return (
    <section id="auth-page" className="d-flex align-items-center justify-content-center" style={{ minHeight: '80vh' }}>
      <div className="col-11 col-md-5 col-lg-4">
        {mode === 'login' ? (
          <form onSubmit={handleLogin} className="p-4 border rounded shadow-sm bg-white">
            <h3 className="text-center mb-1">Member Access</h3>
            <p className="text-center text-muted small">"Unlock the doors to history."</p>
            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <input type="email" className="form-control" required value={form.email} onChange={update('email')} />
            </div>
            <div className="mb-3">
              <label className="form-label">Keyphrase (Password)</label>
              <input type="password" className="form-control" required value={form.password} onChange={update('password')} />
            </div>
            <button type="submit" className="btn btn-dark w-100">Enter Museum</button>
            <p className="text-center mt-3 small">
              New Scholar?{' '}
              <button type="button" className="btn btn-link p-0" onClick={() => setMode('signup')}>Register Here</button>
            </p>
          </form>
        ) : (
          <form onSubmit={handleSignup} className="p-4 border rounded shadow-sm bg-white">
            <h3 className="text-center mb-1">New Registration</h3>
            <p className="text-center text-muted small">"Begin your journey through time."</p>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input className="form-control" required value={form.name} onChange={update('name')} />
            </div>
            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <input type="email" className="form-control" required value={form.email} onChange={update('email')} />
            </div>
            <div className="mb-3">
              <label className="form-label">Create Keyphrase</label>
              <input type="password" className="form-control" required value={form.password} onChange={update('password')} />
            </div>
            <div className="mb-3">
              <label className="form-label">Confirm Keyphrase</label>
              <input type="password" className="form-control" required value={form.confirm} onChange={update('confirm')} />
            </div>
            <button type="submit" className="btn btn-dark w-100">Join the Archives</button>
            <p className="text-center mt-3 small">
              Already a Member?{' '}
              <button type="button" className="btn btn-link p-0" onClick={() => setMode('login')}>Login</button>
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
