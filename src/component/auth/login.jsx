import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { loginUser } from '../../api';
import { Auth } from '../context/authContext';

const inputClass =
  'w-full rounded border border-gray-300 bg-white p-2 text-gray-900 outline-none transition duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-300';

const Login = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { login } = useContext(Auth);

  const [form, setForm] = useState({
    email: location.state?.email || '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const canSubmit = form.email.trim() && form.password;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!canSubmit) return setError('Enter your email and password.');

    setSubmitting(true);
    try {
      const data = await loginUser(form);
      login({ token: data.token, name: data.name });
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto mt-10 max-w-sm animate-fade-in">
      <h1 className="mb-4 text-2xl font-bold">Login</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          className={inputClass}
        />

        <div className="relative">
          <input
            name="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            autoComplete="current-password"
            required
            className={`${inputClass} pr-16`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-sm text-blue-600 transition-colors hover:text-blue-800"
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>

        <button
          type="submit"
          disabled={!canSubmit || submitting}
          className="rounded bg-blue-600 p-2 text-white transition duration-200 hover:bg-blue-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? 'Logging in...' : 'Login'}
        </button>
      </form>

      {error && <p className="mt-3 animate-fade-in text-red-500">{error}</p>}

      <p className="mt-4 text-sm">
        New here?{' '}
        <Link
          to="/register"
          className="text-blue-500 underline transition-colors hover:text-blue-400"
        >
          Register
        </Link>
      </p>
    </div>
  );
};

export default Login;