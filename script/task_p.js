

document.addEventListener("DOMContentLoaded", () => {

  const leftNav = document.querySelector(".left-nav");
  const container_tasks = document.getElementById("container-tasks");
  const allTasksSon = document.querySelector(".all-tasks-son");

  // save the compute style
  const originalDisplay =
    container_tasks.style.display ||
    window.getComputedStyle(container_tasks).display;

  // listen to a click of one of the tasks
  allTasksSon.addEventListener("click", (event) => {
    const clickedTask = event.target.closest(".task");
    if (!clickedTask) return;

    document.body.style.overflow = "hidden";

    // find the data from dataset
    const priority = clickedTask.dataset.priority;
    const status = clickedTask.dataset.status;
    const title = clickedTask.dataset.title;
    const details = clickedTask.dataset.details;
    const img = clickedTask.dataset.img;
    const id = clickedTask.dataset.id;

    // dinamic html for the task detail
    const formHTML = `
      <div class="task-det form-slide-in" id="sideForm"> 
        <div class="up">
          <div class="first-child">
            <br>
            <h1 id="title">${title}</h1>
            <br><br>
            <h3 id="priority">priority: ${priority}</h3>
            <h3 id="status">status: ${status}</h3>
            <br>
            <div class="timer">
              <h3 id="timer-display">00:00:00</h3>
              <button id="addTimeBtn">add time</button>
            </div>
          </div>
          <div class="second">
            <h3 id="kavkav">---</h3>
            <h2>description</h2>
            <p>${details}</p>
          </div>
        </div>
        <div class="more-det">
          <div class="editings">
            <button id="doneBtn">done</button>
            <button id="removeBtn">remove</button>
            <button id="closeBtn">close</button>
            <br>
            <br>
            <h3 id="ttime">total time:</h3>
            <h3 id="my-time">00:00:00</h3>
            <p id="time-msg" style="color: red; display: none;"></p>
            <h3 id="kavkav2">---</h3>
          </div>
          <img id="my-img" src="${img}" alt="task-image">
        </div> 
      </div>`;

    // add the form to the page
    leftNav.insertAdjacentHTML("beforeend", formHTML);

    // opening effect
    const sideForm = document.getElementById("sideForm");
    setTimeout(() => {
      sideForm.classList.add("active");
    }, 100);

    // find the timer-data
    const timerDisplay = document.getElementById("timer-display");
    const myTimeDisplay = document.getElementById("my-time");
    const addTimeBtn = document.getElementById("addTimeBtn");
    const timeMsg = document.getElementById("time-msg");

    // find the user
    const emails = JSON.parse(localStorage.getItem("emails") || "[]");
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const userIndex = emails.findIndex(u => u.mail === currentUser.mail && u.name === currentUser.name);
    const taskObj = currentUser.tasks.find(t => t.id == id);

    // reset the timer
    let totalTimeMs = 0;
    let timerInterval = null;
    let startTime = null;

    // show the existing time
    if (taskObj) {
      if (typeof taskObj.time === "number") {
        totalTimeMs = taskObj.time;
        myTimeDisplay.textContent = formatTime(totalTimeMs);
      }
      document.getElementById("status").textContent = `status: ${taskObj.status}`;
    }

    // change ms to string
    function formatTime(ms) {
      const totalSeconds = Math.floor(ms / 1000);
      const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
      const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
      const seconds = String(totalSeconds % 60).padStart(2, '0');
      return `${hours}:${minutes}:${seconds}`;
    }

    // stop and add time
    addTimeBtn.addEventListener("click", () => {
      const statusElement = document.getElementById("status");
      const statusText = statusElement.textContent.toLowerCase();

      if (statusText.includes("done")) {
        timeMsg.textContent = "the task is already done!";
        timeMsg.style.display = "block";
        return;
      }

      timeMsg.style.display = "none";

      // change the status
      if (statusText.includes("to start")) {
        statusElement.textContent = "status: in progress";
        if (taskObj) {
          taskObj.status = "in progress";
          currentUser.tasks = currentUser.tasks.map(t => t.id == id ? taskObj : t);
          emails[userIndex] = currentUser;
          localStorage.setItem("emails", JSON.stringify(emails));
          localStorage.setItem("currentUser", JSON.stringify(currentUser));
        }
      }

      if (!timerInterval) {
        // timer
        startTime = Date.now();
        addTimeBtn.textContent = "stop";
        timerInterval = setInterval(() => {
          const current = Date.now() - startTime;
          timerDisplay.textContent = formatTime(current);
        }, 1000);
      } else {
       
        clearInterval(timerInterval);
        const elapsed = Date.now() - startTime;
        totalTimeMs += elapsed;

        myTimeDisplay.textContent = formatTime(totalTimeMs);
        timerDisplay.textContent = "00:00:00";

        if (taskObj) {
          taskObj.time = totalTimeMs;
          currentUser.tasks = currentUser.tasks.map(t => t.id == id ? taskObj : t);
          emails[userIndex] = currentUser;
          localStorage.setItem("emails", JSON.stringify(emails));
          localStorage.setItem("currentUser", JSON.stringify(currentUser));
        }

        timerInterval = null;
        startTime = null;
        addTimeBtn.textContent = "add time";

        console.log(`Task "${title}" total time: ${formatTime(totalTimeMs)}`);
      }
    });

    // make as done
    const doneBtn = document.getElementById("doneBtn");
    doneBtn.addEventListener("click", () => {
      const statusElement = document.getElementById("status");
      statusElement.textContent = "status: done";

      if (taskObj) {
        taskObj.status = "done";
        currentUser.tasks = currentUser.tasks.map(t => t.id == id ? taskObj : t);
        emails[userIndex] = currentUser;
        localStorage.setItem("emails", JSON.stringify(emails));
        localStorage.setItem("currentUser", JSON.stringify(currentUser));
      }

      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        addTimeBtn.textContent = "add time";
        timerDisplay.textContent = "00:00:00";
      }
    });

    // close the form
    document.getElementById("closeBtn").addEventListener("click", () => {
      if (timerInterval) clearInterval(timerInterval);
      sideForm.classList.remove("active");
      document.body.style.overflow = "";

      setTimeout(() => {
        sideForm.remove();
        container_tasks.style.display = originalDisplay;
      }, 500);
    });

    // delete the task
    document.getElementById("removeBtn").addEventListener("click", () => {
      if (!taskObj) return;

      currentUser.tasks = currentUser.tasks.filter(t => t.id != id);
      emails[userIndex] = currentUser;

      localStorage.setItem("emails", JSON.stringify(emails));
      localStorage.setItem("currentUser", JSON.stringify(currentUser));

      if (timerInterval) clearInterval(timerInterval);
      sideForm.classList.remove("active");
      document.body.style.overflow = "";

      setTimeout(() => {
        sideForm.remove();
        location.href = "tasks.html"; // רענון הדף
      }, 500);
    });
  });
});
