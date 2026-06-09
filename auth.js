async function login() {

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  let msg = document.getElementById("msg");

  // validation
  if (!email || !password) {
    msg.style.color = "red";
    msg.innerText = "Please fill all fields ❌";
    return;
  }

  try {

    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    console.log("Login Response:", data);

    if (!res.ok) {
      msg.style.color = "red";
      msg.innerText = data.message || "Login failed ❌";
      return;
    }

    // 🔐 save token + role
    localStorage.setItem("token", data.token);
    localStorage.setItem("role", data.role);

    msg.style.color = "green";
    msg.innerText = "Login successful ✅ Redirecting...";

    // redirect after delay
    setTimeout(() => {
      if (data.role === "admin") {
        window.location.href = "admin.html";
      } else {
        window.location.href = "index.html";
      }
    }, 1000);

  } catch (err) {
    console.log(err);
    msg.style.color = "red";
    msg.innerText = "Server error ❌";
  }
}
const API = "http://localhost:5000/api";

/* ================= REGISTER ================= */

async function register() {

  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value.trim();

  let msg = document.getElementById("msg");

  // validation
  if (!name || !email || !password) {
    msg.style.color = "red";
    msg.innerText = "All fields are required ❌";
    return;
  }

  if (password.length < 6) {
    msg.innerText = "Password must be at least 6 characters ❌";
    return;
  }

  try {

    const res = await fetch(`${API}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();

    if (!res.ok) {
      msg.style.color = "red";
      msg.innerText = data.message || "Registration failed ❌";
      return;
    }

    msg.style.color = "green";
    msg.innerText = "Registered successfully ✅ Redirecting...";

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1500);

  } catch (err) {
    console.log(err);
    msg.innerText = "Server error ❌";
  }
}