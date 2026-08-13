const express = require("express");
const app = express();

app.get("/api/user/:id", (req, res) => res.json({}));

app.post("/api/login", (req, res) => res.status(204).end());

module.exports = app;
