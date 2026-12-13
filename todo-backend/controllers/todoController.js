const { nanoid } = require("nanoid");
const { todos } = require("../db");
const { find, findOne, insert, update, remove } = require("../utils");

// @route  GET /api/todos
const getTodos = async (req, res) => {
  try {
    const userTodos = await find(todos, { user: req.user._id });
    // Newest first
    userTodos.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(userTodos);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @route  POST /api/todos
const createTodo = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const newTodo = await insert(todos, {
      _id: nanoid(),
      user: req.user._id,
      title,
      completed: false,
      createdAt: new Date().toISOString(),
    });

    res.status(201).json(newTodo);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @route  PUT /api/todos/:id
const updateTodo = async (req, res) => {
  try {
    const todo = await findOne(todos, { _id: req.params.id });

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    if (todo.user !== req.user._id) {
      return res.status(403).json({ message: "Not authorized to modify this todo" });
    }

    const changes = {
      title: req.body.title ?? todo.title,
      completed: req.body.completed ?? todo.completed,
    };

    await update(todos, { _id: req.params.id }, { $set: changes });
    res.json({ ...todo, ...changes });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @route  DELETE /api/todos/:id
const deleteTodo = async (req, res) => {
  try {
    const todo = await findOne(todos, { _id: req.params.id });

    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    if (todo.user !== req.user._id) {
      return res.status(403).json({ message: "Not authorized to delete this todo" });
    }

    await remove(todos, { _id: req.params.id }, {});
    res.json({ message: "Todo removed", id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { getTodos, createTodo, updateTodo, deleteTodo };
