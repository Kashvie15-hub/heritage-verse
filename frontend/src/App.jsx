import { useEffect, useState, useCallback } from 'react';
import api from './api';
import AuthPage from './components/AuthPage';
import Gallery from './components/Gallery';
import SearchWiki from './components/SearchWiki';
import Journal from './components/Journal';
import Toasts from './components/Toasts';

export default function App() {
  const [user, setUser] = useState(null);
  const [journal, setJournal] = useState({ favorites: [], plans: [], visited: [] });
  const [checkingSession, setCheckingSession] = useState(true);
  const [toasts, setToasts] = useState([]);

  const notify = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
  }, []);

  const loadJournal = useCallback(async () => {
    const { data } = await api.get('/journal');
    setJournal(data);
  }, []);

  // On load: if a token exists, verify it against the API and restore the session
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setCheckingSession(false);
      return;
    }
    api.get('/auth/me')
      .then(({ data }) => {
        setUser(data.user);
        return loadJournal();
      })
      .catch(() => localStorage.removeItem('token'))
      .finally(() => setCheckingSession(false));
  }, [loadJournal]);

  const handleAuthed = async (loggedInUser) => {
    setUser(loggedInUser);
    await loadJournal();
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setJournal({ favorites: [], plans: [], visited: [] });
  };

  const handleAddItem = async (category, name) => {
    try {
      const { data } = await api.post('/journal/add', { category, name });
      setJournal((prev) => ({ ...prev, [category]: data[category] }));
      notify(`Added "${name}" to ${category}.`, 'success');
    } catch {
      notify('Could not save that — please try again.', 'warning');
    }
  };

  const handleRemoveItem = async (category, name) => {
    const { data } = await api.post('/journal/remove', { category, name });
    setJournal((prev) => ({ ...prev, [category]: data[category] }));
  };

  if (checkingSession) return null;

  return (
    <>
      <Toasts toasts={toasts} />
      <nav className="navbar navbar-dark bg-dark px-3">
        <span className="navbar-brand">HERITAGE VERSE</span>
        {user && (
          <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>Logout</button>
        )}
      </nav>

      <main className="container py-4">
        {!user ? (
          <AuthPage onAuthed={handleAuthed} notify={notify} />
        ) : (
          <>
            <section className="text-center mb-5">
              <h1>Witness Human History</h1>
              <p className="text-muted fst-italic">
                "A people without the knowledge of their past history, origin and culture is like a tree without roots."
              </p>
            </section>

            <section className="mb-5">
              <h2 className="h4 mb-3">Artifacts &amp; Heritage Sites</h2>
              <SearchWiki onAddItem={handleAddItem} />
              <Gallery onAddItem={handleAddItem} />
            </section>

            <hr />

            <section>
              <h2 className="h4 mb-3">Your Personal Journal</h2>
              <Journal journal={journal} onRemoveItem={handleRemoveItem} />
            </section>
          </>
        )}
      </main>
    </>
  );
}
