import { useState } from 'react';
import api from '../api';

export default function AuthPage({ onAuthed, notify }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errorMsg, setErrorMsg] = useState('');

  const update = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    setErrorMsg('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      const { data } = await api.post('/auth/login', {
        email: form.email,
        password: form.password,
      });
      localStorage.setItem('token', data.token);
      onAuthed(data.user);
    } catch (err) {
      const msg = err.response?.data?.message || 'Invalid email or password';
      setErrorMsg(msg);
      notify(msg, 'warning');
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (form.password.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }
    if (form.password !== form.confirm) {
      setErrorMsg('Passwords do not match!');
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
      const msg = err.response?.data?.message || 'Could not create account';
      setErrorMsg(msg);
      notify(msg, 'warning');
    }
  };

  return (
    <section id="auth-page" className="w-100 max-w-md mx-auto">
      <div className="w-100">
        {mode === 'login' ? (
          <form onSubmit={handleLogin} className="p-4 border rounded shadow-sm bg-white">
            <h3 className="text-center mb-1">Member Access</h3>
            <p className="text-center text-muted small">"Unlock the doors to history."</p>
            {errorMsg && (
              <div className="alert alert-danger py-2 small text-center" role="alert">
                {errorMsg}
              </div>
            )}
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
            {errorMsg && (
              <div className="alert alert-danger py-2 small text-center" role="alert">
                {errorMsg}
              </div>
            )}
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
