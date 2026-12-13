const Datastore = require("@seald-io/nedb");
const path = require("path");
const fs = require("fs");

// Make sure the db/ folder actually exists before NeDB tries to write into it
const dbFolder = path.join(__dirname, "db");
if (!fs.existsSync(dbFolder)) {
  fs.mkdirSync(dbFolder, { recursive: true });
}

// Each Datastore is its own flat file on disk — think of it as one "table".
const users = new Datastore({
  filename: path.join(dbFolder, "users.db"),
  autoload: true,
});

const todos = new Datastore({
  filename: path.join(dbFolder, "todos.db"),
  autoload: true,
});

// Prevent two users from ever registering with the same email
users.ensureIndex({ fieldName: "email", unique: true });

module.exports = { users, todos };
