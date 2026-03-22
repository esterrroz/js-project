window.onload = function() {
  const par = location.search;
  let param = new URLSearchParams(par);
  const uname = param.get("paraname");
  const umail = param.get("paramail");

  if (uname && umail) {
    document.querySelector("#name").value = uname;
    document.querySelector("#email").value = umail;
  }
};


function login(event) {
    event.preventDefault();
  //validation cheks
 
    const username = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
   


  const error = document.querySelector("#error");

  // check the filling of the fields
  if (!username || !email || !password) {
    error.innerText = "Please fill in all fields.";
    return;
  }

  // find the correct mail from emails
  const emails = JSON.parse(localStorage.getItem("emails")) || [];

    const mail = emails.find(e => e.mail === email);

if(!mail)
{
  setTimeout(() => {
       window.location.href = `sign_in.html?paramuser=${username}&paramemail=${email}`;
     }, 2000);
     error.innerText="The user has not registered yet "
  return
}

  // check if user exist
  const user = emails.find(e => e.mail === email && e.password === password && e.name === username);

  if (!user) {
    error.innerText = "User name or password are wrong.";
    
  
    return;
   }


  localStorage.setItem("currentUser", JSON.stringify(user));
  
  window.location.href=`log.html`

}



