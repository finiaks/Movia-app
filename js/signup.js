document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (localStorage.getItem(username)) {
    alert("User already exists! Please login.");
  } else {
    localStorage.setItem(username, password);
    alert("Signup successful! Please login.");
    window.location.href = "login.html";
  }
});
