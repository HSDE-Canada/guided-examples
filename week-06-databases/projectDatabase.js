const db = require("./db");

function getProjects() {
  return db.prepare("SELECT * FROM projects ORDER BY id DESC").all();
}

function addProject(project) {
  const result = db
    .prepare(`
      INSERT INTO projects (title, student, status, description, link)
      VALUES (?, ?, ?, ?, ?)
    `)
    .run(
      project.title,
      project.student,
      project.status,
      project.description,
      project.link
    );

  return result.lastInsertRowid;
}

module.exports = {
  getProjects,
  addProject
};
