import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../../api';

const passwordRules = [
  { id: 'length', label: 'At least 8 characters', test: (p) => p.length >= 8 },
  { id: 'upper', label: 'One uppercase letter', test: (p) => /[A-Z]/.test(p) },
  { id: 'lower', label: 'One lowercase letter', test: (p) => /[a-z]/.test(p) },
  { id: 'number', label: 'One number', test: (p) => /\d/.test(p) },
];

const inputClass =
  'w-full rounded border border-gray-300 bg-white p-2 text-gray-900 outline-none transition duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-300';

const toggleClass =
  'absolute right-2 top-1/2 -translate-y-1/2 text-sm text-blue-600 transition-colors hover:text-blue-800';

const Register = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const strong = passwordRules.every((r) => r.test(form.password));
  const mismatch = form.confirm !== '' && form.confirm !== form.password;
  const canSubmit =
    form.name.trim() && form.email && strong && form.confirm === form.password;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!strong) return setError('Password does not meet all the rules.');
    if (form.password !== form.confirm)
      return setError('Passwords do not match.');

    setSubmitting(true);
    try {
      await registerUser({
        name: form.name.trim(),
        email: form.email,
        password: form.password,
      });
      navigate('/login', { state: { email: form.email } });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto mt-10 max-w-sm animate-fade-in">
      <h1 className="mb-4 text-2xl font-bold">Create an account</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
          className={inputClass}
        />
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
            autoComplete="new-password"
            required
            className={`${inputClass} pr-16`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className={toggleClass}
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>

        <ul className="space-y-1 text-sm">
          {passwordRules.map((rule) => {
            const met = rule.test(form.password);
            return (
              <li
                key={rule.id}
                className={`flex items-center gap-2 transition-colors duration-300 ${
                  met ? 'text-green-500' : 'opacity-70'
                }`}
              >
                <span
                  className={`inline-block w-4 transition-transform duration-300 ${
                    met ? 'scale-110' : 'scale-100'
                  }`}
                >
                  {met ? '✓' : '○'}
                </span>
                {rule.label}
              </li>
            );
          })}
        </ul>

        <div className="relative">
          <input
            name="confirm"
            type={showConfirm ? 'text' : 'password'}
            placeholder="Confirm password"
            value={form.confirm}
            onChange={handleChange}
            autoComplete="new-password"
            required
            className={`${inputClass} pr-16`}
          />
          <button
            type="button"
            onClick={() => setShowConfirm((s) => !s)}
            aria-label={showConfirm ? 'Hide password' : 'Show password'}
            className={toggleClass}
          >
            {showConfirm ? 'Hide' : 'Show'}
          </button>
        </div>
        {mismatch && (
          <p className="animate-fade-in text-sm text-red-500">
            Passwords do not match.
          </p>
        )}

        <button
          type="submit"
          disabled={!canSubmit || submitting}
          className="rounded bg-blue-600 p-2 text-white transition duration-200 hover:bg-blue-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting ? 'Creating account...' : 'Register'}
        </button>
      </form>

      {error && <p className="mt-3 animate-fade-in text-red-500">{error}</p>}

      <p className="mt-4 text-sm">
        Already have an account?{' '}
        <Link
          to="/login"
          className="text-blue-500 underline transition-colors hover:text-blue-400"
        >
          Login
        </Link>
      </p>
    </div>
  );
};

export default Register;