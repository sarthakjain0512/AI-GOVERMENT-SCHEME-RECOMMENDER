async function addScheme() {

  const token = localStorage.getItem("token");

  const scheme = {
    name: document.getElementById("name").value,
    category: document.getElementById("category").value,
    description: document.getElementById("desc").value
  };

  await fetch("http://localhost:5000/api/schemes", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": token
    },
    body: JSON.stringify(scheme)
  });

  alert("Scheme added ✅");
}