const projectForm = document.querySelector("#project-form");
const titleInput = document.querySelector("#title-input");
const studentInput = document.querySelector("#student-input");
const statusInput = document.querySelector("#status-input");
const descriptionInput = document.querySelector("#description-input");
const linkInput = document.querySelector("#link-input");
const formMessage = document.querySelector("#form-message");
const projectList = document.querySelector("#project-list");

async function loadProjects() {
  const response = await fetch("/projects");
  const projects = await response.json();

  projectList.innerHTML = "";

  if (projects.length === 0) {
    projectList.innerHTML = `<article class="project-card">No projects saved yet.</article>`;
    return;
  }

  for (const project of projects) {
    projectList.innerHTML += `
      <article class="project-card">
        <span class="status">${project.status}</span>
        <h2>${project.title}</h2>
        <p>Student: ${project.student}</p>
        <p>${project.description}</p>
        ${project.link ? `<a href="${project.link}" target="_blank">Open Project</a>` : ""}
      </article>
    `;
  }
}

async function saveProject(event) {
  event.preventDefault();

  const newProject = {
    title: titleInput.value,
    student: studentInput.value,
    status: statusInput.value,
    description: descriptionInput.value,
    link: linkInput.value
  };

  const response = await fetch("/projects", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(newProject)
  });

  const data = await response.json();
  formMessage.textContent = data.message;

  if (response.ok) {
    projectForm.reset();
    loadProjects();
  }
}

projectForm.addEventListener("submit", saveProject);
loadProjects();
