/* ================= MULTI STEP ================= */

let currentStep = 1;

function nextStep() {

  let current = document.querySelector(".step-" + currentStep);
  if (current) current.style.display = "none";

  currentStep++;

  let next = document.querySelector(".step-" + currentStep);

  if (next) {
    next.style.display = "block";
  }
}

/* ================= SELECT BUTTONS ================= */

function setupSelectable(className) {
  document.addEventListener("click", function (e) {

    if (e.target.classList.contains(className)) {

      document.querySelectorAll("." + className).forEach(el => {
        el.classList.remove("active");
      });

      e.target.classList.add("active");

    }

  });
}

setupSelectable("gender");
setupSelectable("category");

/* ================= FETCH FROM BACKEND ================= */

async function fetchSchemesFromBackend() {
  try {
    const res = await fetch("http://localhost:5000/api/schemes");

    const data = await res.json();

    console.log("Backend Data:", data);

    return data;

  } catch (err) {
    console.log("Error fetching data:", err);
    return [];
  }
}

/* ================= SHOW SCHEMES ================= */

async function showSchemes() {

  let selected = document.querySelector(".category.active");

  if (!selected) {
    alert("Please select a category!");
    return;
  }

  let selectedCategory = selected.innerText.trim();

  try {
    const res = await fetch("http://localhost:5000/api/schemes");
    const schemes = await res.json();

    let filtered = schemes.filter(s =>
      s.category &&
      s.category.toLowerCase() === selectedCategory.toLowerCase()
    );

    let box = document.getElementById("result-box");

    if (filtered.length === 0) {
      box.innerHTML = "<p>No schemes found ❌</p>";
    } else {

      box.innerHTML = filtered.map(s => `
        <div class="scheme-card">
          <h3>${s.name}</h3>
          <p>${s.description}</p>
        </div>
      `).join("");

    }

    document.getElementById("result-section").style.display = "block";

  } catch (err) {
    console.log(err);
    alert("Error fetching data");
  }

}
box.innerHTML = filtered.map(s => `
  <div class="scheme-card">
    <h3><i class="fa-solid fa-graduation-cap"></i> ${s.name}</h3>
    <p><i class="fa-solid fa-circle-info"></i> ${s.description}</p>
    <a href="#" class="apply-btn">
      <i class="fa-solid fa-paper-plane"></i> Apply
    </a>
  </div>
`).join("");
async function showSchemes() {

  let selected = document.querySelector(".category.active");

  if (!selected) {
    alert("Please select a category!");
    return;
  }

  let selectedCategory = selected.innerText.trim();

  // 🔥 SHOW LOADER
  document.getElementById("loader").style.display = "block";
  document.getElementById("result-section").style.display = "none";

  try {
    const res = await fetch("http://localhost:5000/api/schemes");
    const schemes = await res.json();

    let filtered = schemes.filter(s =>
      s.category &&
      s.category.toLowerCase() === selectedCategory.toLowerCase()
    );

    let box = document.getElementById("result-box");

    if (filtered.length === 0) {
      box.innerHTML = "<p>No schemes found ❌</p>";
    } else {
      box.innerHTML = filtered.map(s => `
        <div class="scheme-card">
          <h3><i class="fa-solid fa-graduation-cap"></i> ${s.name}</h3>
          <p>${s.description}</p>
          <a href="#" class="apply-btn">Apply</a>
        </div>
      `).join("");
    }

    // 🔥 HIDE LOADER
    document.getElementById("loader").style.display = "none";
    document.getElementById("result-section").style.display = "block";

  } catch (err) {
    console.log(err);
  }
}