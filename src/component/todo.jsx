import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Auth } from './context/authContext';
import { Theme } from './context/themeContext';
import { getTodos, createTodo, updateTodo, deleteTodo } from '../api';

const Todo = () => {
  const { user, logout } = useContext(Auth);
  const { theme } = useContext(Theme);
  const navigate = useNavigate();

  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [adding, setAdding] = useState(false);
  const [removing, setRemoving] = useState([]);
  const [confirmTodo, setConfirmTodo] = useState(null); // task waiting for confirmation

  const handleError = (err) => {
    if (err.message.toLowerCase().includes('not authorized')) {
      logout();
      navigate('/login');
      return;
    }
    setError(err.message);
  };

  useEffect(() => {
    if (!user) {
      setTodos([]);
      return;
    }
    setLoading(true);
    getTodos()
      .then(setTodos)
      .catch(handleError)
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  // close the popup with the Escape key
  useEffect(() => {
    if (!confirmTodo) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setConfirmTodo(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [confirmTodo]);

  const handleAdd = async (e) => {
    e.preventDefault();
    setError('');
    if (!title.trim()) return;

    if (!user) {
      navigate('/register');
      return;
    }

    setAdding(true);
    try {
      const newTodo = await createTodo(title.trim());
      setTodos((prev) => [newTodo, ...prev]);
      setTitle('');
    } catch (err) {
      handleError(err);
    } finally {
      setAdding(false);
    }
  };

  const handleToggle = async (todo) => {
    try {
      const updated = await updateTodo(todo._id, {
        completed: !todo.completed,
      });
      setTodos((prev) => prev.map((t) => (t._id === todo._id ? updated : t)));
    } catch (err) {
      handleError(err);
    }
  };

  const handleDelete = async (id) => {
    setRemoving((prev) => [...prev, id]);
    try {
      await deleteTodo(id);
      setTimeout(() => {
        setTodos((prev) => prev.filter((t) => t._id !== id));
        setRemoving((prev) => prev.filter((r) => r !== id));
      }, 300);
    } catch (err) {
      setRemoving((prev) => prev.filter((r) => r !== id));
      handleError(err);
    }
  };

  // runs when the user clicks "Delete" inside the popup
  const confirmDelete = () => {
    const id = confirmTodo._id;
    setConfirmTodo(null);
    handleDelete(id);
  };

  const remaining = todos.filter((t) => !t.completed).length;

  return (
    <div className="mx-auto max-w-md">
      <h1 className="text-2xl font-bold">Your tasks</h1>
      <p className="mb-4 text-sm opacity-70 transition-opacity duration-300">
        {user
          ? `${remaining} of ${todos.length} tasks remaining`
          : 'Add a task to create an account and start saving your list.'}
      </p>

      <form onSubmit={handleAdd} className="mb-4 flex gap-2">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a task..."
          className="flex-1 rounded border border-gray-300 bg-white p-2 text-gray-900 outline-none transition duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-300"
        />
        <button
          type="submit"
          disabled={adding}
          className="rounded bg-blue-600 px-4 text-white transition duration-200 hover:bg-blue-700 active:scale-95 disabled:opacity-50"
        >
          {adding ? '...' : 'Add'}
        </button>
      </form>

      {error && <p className="mb-3 animate-fade-in text-red-500">{error}</p>}

      {loading && (
        <div className="flex justify-center py-6">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
        </div>
      )}

      {user && !loading && todos.length === 0 && (
        <p className="animate-fade-in opacity-70">
          No tasks yet. Add your first one above.
        </p>
      )}

      <ul>
        {todos.map((todo, index) => {
          const isRemoving = removing.includes(todo._id);
          return (
            <li
              key={todo._id}
              style={{ animationDelay: `${Math.min(index, 8) * 50}ms` }}
              className={`animate-fade-in overflow-hidden border-b transition-all duration-300 ease-out [animation-fill-mode:backwards] ${
                isRemoving
                  ? 'max-h-0 -translate-x-4 border-transparent opacity-0'
                  : 'max-h-40 translate-x-0 opacity-100'
              }`}
            >
              <div className="flex items-center gap-3 py-3">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggle(todo)}
                  className="h-4 w-4 cursor-pointer accent-blue-600 transition-transform duration-200 active:scale-90"
                />

                <span
                  className={`flex-1 transition-opacity duration-300 ${
                    todo.completed ? 'opacity-50' : 'opacity-100'
                  }`}
                >
                  <span
                    className={`relative inline-block after:absolute after:left-0 after:top-1/2 after:h-px after:bg-current after:transition-all after:duration-300 after:content-[''] ${
                      todo.completed ? 'after:w-full' : 'after:w-0'
                    }`}
                  >
                    {todo.title}
                  </span>
                </span>

                {/* opens the popup instead of deleting right away */}
                <button
                  onClick={() => setConfirmTodo(todo)}
                  aria-label="Delete task"
                  className="rounded border px-2 py-1 text-sm transition duration-200 hover:border-red-500 hover:text-red-500 active:scale-95"
                >
                  Delete
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      {/* confirm delete popup */}
      {confirmTodo && (
        <div
          className="fixed inset-0 z-50 flex animate-fade-in items-center justify-center bg-black/60 p-4"
          onClick={() => setConfirmTodo(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-title"
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-sm animate-fade-in rounded-lg border p-5 shadow-xl ${
              theme === 'dark'
                ? 'border-gray-700 bg-gray-800 text-white'
                : 'border-gray-200 bg-white text-gray-900'
            }`}
          >
            <h2 id="confirm-title" className="text-lg font-semibold">
              Delete this task?
            </h2>
            <p className="mt-2 break-words text-sm opacity-80">
              "{confirmTodo.title}" will be removed permanently.
            </p>

            <div className="mt-5 flex justify-end gap-2">
              <button
                autoFocus
                onClick={() => setConfirmTodo(null)}
                className="rounded border px-3 py-1.5 text-sm transition duration-200 hover:bg-gray-500/20 active:scale-95"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="rounded bg-red-600 px-3 py-1.5 text-sm text-white transition duration-200 hover:bg-red-700 active:scale-95"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Todo;