const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    // use the backend's message so the form can show it
    throw new Error(data.message || 'Something went wrong');
  }
  return data;
}

// ---- Auth ----
export const registerUser = (body) =>
  request('/api/auth/register', { method: 'POST', body: JSON.stringify(body) });

export const loginUser = (body) =>
  request('/api/auth/login', { method: 'POST', body: JSON.stringify(body) });

// ---- Token helpers ----
export const saveSession = ({ token, name }) => {
  localStorage.setItem('token', token);
  localStorage.setItem('name', name);
};
export const clearSession = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('name');
};
export const isLoggedIn = () => Boolean(localStorage.getItem('token'));

// ---- Todos (all need the token) ----
const authHeader = () => ({
  Authorization: `Bearer ${localStorage.getItem('token')}`,
});

export const getTodos = () =>
  request('/api/todos', { headers: authHeader() });

export const createTodo = (title) =>
  request('/api/todos', {
    method: 'POST',
    headers: authHeader(),
    body: JSON.stringify({ title }),
  });

export const updateTodo = (id, changes) =>
  request(`/api/todos/${id}`, {
    method: 'PUT',
    headers: authHeader(),
    body: JSON.stringify(changes),
  });

export const deleteTodo = (id) =>
  request(`/api/todos/${id}`, {
    method: 'DELETE',
    headers: authHeader(),
  });