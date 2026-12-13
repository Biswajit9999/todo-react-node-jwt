# Todo App Backend (Node.js + Express + NeDB)

A REST API for a to-do app with JWT authentication, using **NeDB**, an embedded,
file-based database. No separate database server or cloud account is needed;
it writes to local `.db` files.

## Tech Stack
- **Express**: web server and routing
- **NeDB** (`@seald-io/nedb`): embedded database with a MongoDB-like API
- **bcryptjs**: password hashing
- **jsonwebtoken (JWT)**: stateless authentication
- **nanoid**: short unique IDs for users and todos
- **cors**: lets the separately hosted React frontend call this API

## Features
- Register and login with JWT authentication and bcrypt password hashing
- Password rules enforced on the server (8+ characters, upper and lower
  case letters, and a number)
- Protected REST API: each user can only view, edit and delete their own todos
- Embedded NeDB storage, so there is no external database to set up

## Project Structure
```
todo-backend/
├── db/                            # NeDB data files (auto-created)
├── routes/auth.js                 # /api/auth/* routes
├── routes/todos.js                # /api/todos/* routes
├── controllers/authController.js  # register / login / me logic
├── controllers/todoController.js  # CRUD logic for todos
├── middleware/authMiddleware.js   # verifies the JWT, protects routes
├── db.js                          # sets up the NeDB datastores
├── utils.js                       # promise wrappers around NeDB's callback API
├── index.js                       # app entry point
├── .env.example                   # copy to .env and set JWT_SECRET
└── package.json
```

## Setup

Requires Node.js 18 or newer.

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and set `JWT_SECRET` to a long random string. You can generate
   one with:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
   No database URL is needed.

3. **Run the server**
   ```bash
   npm run dev     # auto-restarts on file changes (nodemon)
   # or
   npm start
   ```
   You should see `Server running on port 5000`. NeDB creates `users.db` and
   `todos.db` inside `/db` automatically on first run.

## API Reference

### Auth
| Method | Route | Body | Auth required | Description |
|---|---|---|---|---|
| POST | `/api/auth/register` | `{ name, email, password }` | No | Create an account, returns a token |
| POST | `/api/auth/login` | `{ email, password }` | No | Log in, returns a token |
| GET | `/api/auth/me` | none | Yes | Get the current user's profile |

Passwords must have at least 8 characters, an uppercase letter, a lowercase
letter and a number.

### Todos
All todo routes require the header `Authorization: Bearer <token>`.

| Method | Route | Body | Description |
|---|---|---|---|
| GET | `/api/todos` | none | Get all of your todos |
| POST | `/api/todos` | `{ title }` | Create a todo |
| PUT | `/api/todos/:id` | `{ title?, completed? }` | Update a todo |
| DELETE | `/api/todos/:id` | none | Delete a todo |

## Testing with curl
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Biswajit","email":"test@example.com","password":"Test1234"}'

curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test1234"}'

curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"title":"Learn backend development"}'

curl http://localhost:5000/api/todos \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Deploying to Render

1. Push this project to a GitHub repo (the `.gitignore` excludes
   `node_modules`, `.env` and the `.db` data files).
2. On Render, create a new **Web Service** and connect the repo.
   - Root Directory: `todo-backend`
   - Build command: `npm install`
   - Start command: `npm start`
3. Add an environment variable in Render's dashboard: `JWT_SECRET`, set to a
   long random string. `PORT` is provided by Render automatically.

## Frontend
The React client lives in the project root (`/src`) and calls this API using
the `REACT_APP_API_URL` environment variable.

## Known limitations
- NeDB writes to local files, and Render's free tier has an ephemeral
  filesystem, so data resets whenever the service restarts, redeploys or
  spins down from inactivity. A hosted database such as PostgreSQL or MongoDB
  would keep it; only the database layer would need to change.
- On the free tier, the first request after a period of inactivity can take
  up to a minute while the service wakes up.