window.onload = function () {
  const par = location.search;
  let param = new URLSearchParams(par);
  const uname = param.get("paramuser");
  const umail = param.get("paramemail");

  if (uname && umail) {
    document.querySelector("#username").value = uname;
    document.querySelector("#email").value = umail;
  }
};

function register(event) {
  event.preventDefault();
  //variables
  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const pass1 = document.getElementById("password").value;
  const pass2 = document.getElementById("password_again").value;

  const emails = JSON.parse(localStorage.getItem("emails") || "[]");

  const error = document.querySelector("#error");
  //validation cheks
  if (!username || !email || !pass1 || !pass2) {
    error.innerHTML = "Please fill in all fields.";
    return;
  }
  if (pass1 !== pass2) {
    error.innerHTML = "The passwords do not match.";
    return;
  }

  const e = emails.find((e) => e.mail === email);
  if (e) {
    error.innerHTML = "email address already exists in the system";
    setTimeout(() => {
      window.location.href = `log_in.html?paramail=${email}&paraname=${username}`;
    }, 2000);
    return;
  }
  //insert the user detials
  emails.push({
    name: username,
    mail: email,
    password: pass1,
    tasks: [],
  });

  localStorage.setItem("emails", JSON.stringify(emails));
  //message to the user and transform to tasks page
 

  const user = emails.find((e) => e.mail === email && e.name === username);
  localStorage.setItem("currentUser", JSON.stringify(user));


  window.location.href = `log.html`;
}
