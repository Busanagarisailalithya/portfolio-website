const express = require("express");
const app = express();

const projects = require("./projects.json");

app.get("/", (req, res) => {
    res.send("Portfolio Backend Running Successfully!");
});

app.get("/projects", (req, res) => {
    res.json(projects);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});