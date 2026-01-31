// Register
function register() {
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;

  if (!email || !password) {
    document.getElementById("regMsg").innerText = "All fields required";
    return;
  }

  localStorage.setItem("email", email);
  localStorage.setItem("password", password);

  document.getElementById("regMsg").innerText = "Registration successful";
}

// Login
function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const storedEmail = localStorage.getItem("email");
  const storedPassword = localStorage.getItem("password");

  if (email === storedEmail && password === storedPassword) {
    window.location.href = "portfolio.html";
  } else {
    document.getElementById("loginMsg").innerText = "Invalid credentials";
  }
}

// Load portfolio data
if (window.location.pathname.includes("portfolio.html")) {
  const email = localStorage.getItem("email");

  if (!email) {
    window.location.href = "index.html";
  } else {
    document.getElementById("userEmail").innerText = email;
  }
}

// Logout
function logout() {
  window.location.href = "index.html";
}
