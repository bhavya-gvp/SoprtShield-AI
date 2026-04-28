import { useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { auth } from './firebase';
import LandingPage from './pages/LandingPage';
import UploadPage from './pages/UploadPage';
import ResultsPage from './pages/ResultsPage';
import DashboardPage from './pages/DashboardPage';
import AuthPage from './pages/AuthPage';
import NavBar from './components/NavBar';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [authLoaded, setAuthLoaded] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoaded(true);
    });
    return unsubscribe;
  }, []);

  const contextValue = useMemo(() => ({ user, authLoaded }), [user, authLoaded]);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-surface text-slate-900 transition-colors duration-300">
        <NavBar user={user} onSignOut={() => signOut(auth)} />
        <main className="mx-auto max-w-7xl px-4 pb-14 pt-6 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<LandingPage user={user} />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route
              path="/upload"
              element={
                <ProtectedRoute user={user} authLoaded={authLoaded}>
                  <UploadPage user={user} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute user={user} authLoaded={authLoaded}>
                  <DashboardPage user={user} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/results/:analysisId"
              element={
                <ProtectedRoute user={user} authLoaded={authLoaded}>
                  <ResultsPage user={user} />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
