// go to tasks page
setTimeout(() => {
    const params = new URLSearchParams(location.search);
    const email = params.get("email");
    const username = params.get("username");
    window.location.href = `tasks.html`;
  }, 3000);