# Todo App (React + Node.js)

A full-stack task manager with user accounts. Visitors can browse the app
without signing in, and are asked to register when they try to add a task.
Each user sees and manages only their own tasks.

**Live demo:** YOUR_VERCEL_URL
**API:** YOUR_RENDER_URL

> The API runs on a free Render instance, so the first request after a period
> of inactivity can take up to a minute while it wakes up. Data on the free
> tier also resets when the service restarts.

<!-- Add 1 or 2 screenshots here, e.g. ![Todo page](./screenshots/todos.png) -->

## Features
- Register and login with JWT authentication
- Live password checklist on the register form (8+ characters, upper and
  lower case, a number), enforced again on the server
- Header that changes with login state: Login/Register when logged out, the
  user's name and Logout when logged in
- Add, complete and delete tasks, with a confirmation popup before deleting
- Protected API: users can only read and change their own tasks
- Dark theme by default with a light/dark toggle that remembers your choice
- Responsive layout and smooth animations (respects reduced-motion settings)

## Tech Stack
**Frontend:** React (Create React App), React Router, Context API,
Tailwind CSS
**Backend:** Node.js, Express, NeDB, JSON Web Tokens, bcryptjs
**Hosting:** Vercel (frontend) and Render (backend)

## Project Structure
```
todo-react-node-jwt/
├── src/
│   ├── component/
│   │   ├── auth/            # login.jsx, register.jsx
│   │   ├── context/         # authContext.js, themeContext.js
│   │   └── todo.jsx         # todo page
│   ├── layout.jsx           # header and page outlet
│   ├── api.js               # all backend calls
│   └── App.js               # routes
└── todo-backend/            # Express API (see its README)
```

## Run Locally

Requires Node.js 18 or newer.

1. **Start the backend**
   ```bash
   cd todo-backend
   npm install
   cp .env.example .env     # then set JWT_SECRET
   npm run dev
   ```
   The API runs on http://localhost:5000.

2. **Start the frontend** (in a second terminal, from the project root)
   ```bash
   npm install
   npm start
   ```
   The app opens at http://localhost:3000.

### Environment variables
| Variable | Where | Purpose |
|---|---|---|
| `JWT_SECRET` | `todo-backend/.env` | Secret used to sign login tokens |
| `REACT_APP_API_URL` | frontend `.env` | API address (defaults to `http://localhost:5000`) |

See [`todo-backend/README.md`](./todo-backend/README.md) for the API reference.

## Known Limitations
- Login tokens are stored in `localStorage`, which is simple but can be read
  by scripts on the page. HTTP-only cookies would be safer for production.
- NeDB stores data in local files, so it resets on free-tier restarts. A
  hosted database such as PostgreSQL or MongoDB would keep it.

## Author
Biswajit Das | [GitHub](https://github.com/Biswajit9999) | [LinkedIn](https://www.linkedin.com/in/biswajit-das-44a4751b1)