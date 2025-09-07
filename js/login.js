document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const storedPassword = localStorage.getItem(username);

  if (storedPassword === password) {
    alert("Login successful!");
    localStorage.setItem("loggedInUser", username); // save session
    window.location.href = "index.html";
  } else {
    alert("Invalid credentials! Please try again.");
  }
});
