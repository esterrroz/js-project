

document.addEventListener("DOMContentLoaded", () => {
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  if (!currentUser) {
    alert("User not logged in.");
    window.location.href = "log_in.html";
    return;
  }

  loadAllTasks(currentUser);
});

let allTasks = []; 
let currentFilters = {
  status: null,
  priority: null,
};


function injectTask(task) {
  const container = document.querySelector(".all-tasks-son");

  const taskDiv = document.createElement("div");
  taskDiv.className = "task";
  taskDiv.dataset.title=task.title;
  taskDiv.dataset.priority = task.priority;
  taskDiv.dataset.status = task.status;
  taskDiv.dataset.id = task.id;
  taskDiv.dataset.details=task.details;
  taskDiv.dataset.img=task.img;

  taskDiv.innerHTML = `
        <h2>${task.title}</h2>
        <img src="${task.img}" alt="task image">
    `;

  container.appendChild(taskDiv);
}

function loadAllTasks(user) {
  const container = document.querySelector(".all-tasks-son");
  container.innerHTML = "";
   if (!user.tasks || user.tasks.length === 0) {
    container.innerHTML = `<img id="no" src="../images/no-tasks.svg">`;
    return;
   }

  allTasks = user.tasks;
  allTasks.forEach(injectTask);
}

//filts
function filterTasks() {
  const container = document.querySelector(".all-tasks-son");
  container.innerHTML = "";

  const filtered = allTasks.filter((task) => {
    const matchPriority =
      !currentFilters.priority || task.priority === currentFilters.priority;
    const matchStatus =
      !currentFilters.status || task.status === currentFilters.status;
    return matchPriority && matchStatus;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<img id="no" src="../images/no-tasks.svg">`;
    return;
  }

  filtered.forEach(injectTask);
}

const links = document.querySelectorAll(".dropdown-content a");

links.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    const filterType = link.parentElement.dataset.filter;
    const value = link.dataset.value.trim();

    currentFilters[filterType] = value;
    filterTasks();
  });
});

//timer

const taskId = "exampleTask123"; 
const timerKey = `timer_${taskId}`;
const timerStateKey = `timer_running_${taskId}`;

let seconds = parseInt(localStorage.getItem(timerKey)) || 0;
let isRunning = localStorage.getItem(timerStateKey) === "true";

const timeDisplay = document.createElement("span");
timeDisplay.textContent = formatTime(seconds);
const button = document.createElement("button");
button.textContent = isRunning ? "Pause" : "Start";

let interval = null;

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

if (isRunning) {
  interval = setInterval(() => {
    seconds++;
    timeDisplay.textContent = formatTime(seconds);
    localStorage.setItem(timerKey, seconds);
  }, 1000);

  button.textContent = "Pause";
}
localStorage.setItem(timerStateKey, isRunning);

// reset filters

document.getElementById("reset-filters").addEventListener("click", () => {
  currentFilters.priority = null;
  currentFilters.status = null;
  filterTasks(); 
});

function log_out() {
  const currentUser = undefined;
  window.location.href = "../index.html";
}
function encourage() {
  window.location.href = "encourage.html";
}
