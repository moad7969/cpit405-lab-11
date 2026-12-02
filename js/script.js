// CPIT-405 Lab 11 — Ajax (JSON + PHP)
// Student: Mohammed Abdullah Alharbi — ID: 2337452

// Task 3: use Ajax to request the PHP script (JSON format) and show the result in the console.

const URL = "students.php";
const statusEl = document.getElementById("status");
const table = document.getElementById("table");
const rows = document.getElementById("rows");

// 1) XMLHttpRequest
function loadWithXHR() {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", URL);
  xhr.onload = function () {
    if (xhr.status === 200) {
      const students = JSON.parse(xhr.responseText); // parse the JSON text
      showResult(students, "XMLHttpRequest");
    } else {
      showError("HTTP " + xhr.status);
    }
  };
  xhr.onerror = function () {
    showError("Network error");
  };
  xhr.send();
}

// 2) fetch (async/await)
async function loadWithFetch() {
  try {
    const res = await fetch(URL);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const students = await res.json();
    showResult(students, "fetch()");
  } catch (err) {
    showError(err.message);
  }
}

function showResult(students, method) {
  // Display the result in the console
  console.log("Response from " + URL + " (" + method + "):");
  console.log(students);
  console.table(students);
  students.forEach(function (s) {
    console.log(s.name + ": " + s.total);
  });

  // Also show it on the page
  rows.innerHTML = "";
  students.forEach(function (s) {
    const tr = document.createElement("tr");
    const name = document.createElement("td");
    const total = document.createElement("td");
    name.textContent = s.name;
    total.textContent = s.total;
    tr.append(name, total);
    rows.appendChild(tr);
  });
  table.hidden = false;
  statusEl.className = "status";
  statusEl.textContent = "Loaded " + students.length + " students with " + method + ". See the console for the JSON.";
}

function showError(msg) {
  console.error("Request failed: " + msg);
  statusEl.className = "status error";
  statusEl.textContent = "Request failed: " + msg;
}

document.getElementById("xhrBtn").addEventListener("click", loadWithXHR);
document.getElementById("fetchBtn").addEventListener("click", loadWithFetch);
