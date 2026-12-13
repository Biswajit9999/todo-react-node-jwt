import React, { useContext, useEffect } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { Theme } from './component/context/themeContext';
import { Auth } from './component/context/authContext';

const Layout = () => {
  const { theme, toggleTheme } = useContext(Theme);
  const { user, logout } = useContext(Auth);
  const navigate = useNavigate();

  // paint the whole page, not just one div
  useEffect(() => {
    document.body.className =
      theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900';
  }, [theme]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-[100dvh] overflow-x-hidden">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3 sm:px-6">
        <Link to="/" className="whitespace-nowrap text-lg font-semibold">
          My todos
        </Link>

        <div className="flex items-center gap-2 text-sm sm:gap-4">
          {user ? (
            <>
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-xs font-medium text-blue-700">
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <span className="hidden sm:inline">{user.name}</span>
              <button
                onClick={handleLogout}
                className="rounded border px-2 py-1"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link
                to="/register"
                className="rounded bg-blue-600 px-3 py-1 text-white"
              >
                Register
              </Link>
            </>
          )}

          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded border px-2 py-1"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      <main className="p-4 sm:p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;