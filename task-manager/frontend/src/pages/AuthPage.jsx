import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AuthPage = () => {
  const { user, login, signup } = useAuth();
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  if (user) return <Navigate to="/dashboard" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isSignup) await signup(form);
      else await login(form);
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed');
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <form onSubmit={submit} className="glass w-full max-w-md space-y-4 rounded-2xl p-6">
        <h1 className="text-2xl font-bold">{isSignup ? 'Create account' : 'Welcome back'}</h1>
        {isSignup && (
          <input placeholder="Full name" className="w-full rounded-lg border p-2" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        )}
        <input type="email" placeholder="Email" className="w-full rounded-lg border p-2" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input type="password" placeholder="Password" className="w-full rounded-lg border p-2" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        {error && <p className="text-sm text-red-500">{error}</p>}
        <button className="w-full rounded-lg bg-brand-500 py-2 font-semibold text-white">{isSignup ? 'Sign Up' : 'Login'}</button>
        <button type="button" className="w-full text-sm text-brand-700 dark:text-brand-50" onClick={() => setIsSignup((v) => !v)}>
          {isSignup ? 'Have an account? Login' : 'No account? Sign up'}
        </button>
      </form>
    </main>
  );
};

export default AuthPage;
