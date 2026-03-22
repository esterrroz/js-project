document.addEventListener("DOMContentLoaded", () => {
  // add a listener for submition
  const form = document.getElementById("task-form");
  if (form) {
    form.addEventListener("submit", addTask);
  }

  // when a form is submits, if the user is not found-we transform him to the log-in page
  const bt = document.getElementById("bt");
  if (bt) {
    bt.addEventListener("click", () => {
      const user = JSON.parse(localStorage.getItem("currentUser"));

      if (user) {
        window.location.href = `tasks.html?paramail=${user.mail}&paraname=${user.name}`;
      } else {
        alert("Please sign in first");
        window.location.href = "sign_in.html";
      }
    });
  }
});

// function to save task details
function addTask(event) {
  event.preventDefault();

  const param = new URLSearchParams(location.search);
  const email = param.get("paramail");
  const username = param.get("paraname");

  const title = document.getElementById("name").value;
  const details = document.getElementById("details").value;
  const priority = document.getElementById("priority").value;
  // adding a random animal image to the current task
  const animalImages = [
    "../images/one_one/bird-reverse.svg",
    "../images/one_one/giraffe.svg",
    "../images/one_one/zebra.svg",
    "../images/one_one/elephant.svg",
    "../images/one_one/bilder.svg",
    "../images/one_one/zikit.svg",
    "../images/one_one/runner.svg",
    "../images/one_one/peacock.svg",
    "../images/one_one/monkey.svg",
  ];
  const img = animalImages[Math.floor(Math.random() * animalImages.length)];

  const task = {
    id: Date.now(),
    title,
    details,
    priority,
    status: "to start",
    img,
    time: "00:00:00",
  };
  // find the match user
  const users = JSON.parse(localStorage.getItem("emails") || "[]");
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const nouser = document.querySelector("#nouser");
  // if the user is not found-we transform him to log-in page
  if (!user) {
    nouser.innerHTML = "log in before adding tasks";
    setTimeout(() => {
      window.location.href = "sign_in.html";
    }, 2000);
    return;
  }

  //find the user
  const index = users.findIndex(
    (u) => u.mail === user.mail && u.name === user.name
  );

  //add the task
  user.tasks.push(task);
  users[index] = user;
  localStorage.setItem("emails", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(user));

  window.location.href = `tasks.html?paramail=${user.mail}&paraname=${user.name}`;
}
