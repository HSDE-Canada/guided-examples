const express = require("express");
const path = require("path");
const { getProjects, addProject } = require("./projectDatabase");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/projects", function (req, res) {
  const projects = getProjects();
  res.json(projects);
});

app.post("/projects", function (req, res) {
  const project = req.body;

  if (!project.title || !project.student) {
    return res.status(400).json({
      message: "Project title and student name are required."
    });
  }

  const id = addProject({
    title: project.title,
    student: project.student,
    status: project.status || "In Progress",
    description: project.description || "",
    link: project.link || ""
  });

  res.json({
    message: "Project saved!",
    id: id
  });
});

app.listen(PORT, function () {
  console.log(`Server is running on http://localhost:${PORT}`);
});
