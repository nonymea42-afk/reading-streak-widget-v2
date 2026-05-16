const streakEl = document.getElementById("streak");
const statusEl = document.getElementById("status");
const progressBar = document.getElementById("progressBar");
const widget = document.getElementById("widget");

let streak = Number(localStorage.getItem("streak")) || 0;
let lastRead = localStorage.getItem("lastRead");

function getToday() {
  return new Date().toISOString().split("T")[0];
}

function getYesterday() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split("T")[0];
}

function logReading() {
  const today = getToday();

  if (lastRead === today) return;

  if (lastRead === getYesterday()) {
    streak += 1;
  } else {
    streak = 1;
  }

  lastRead = today;

  localStorage.setItem("streak", streak);
  localStorage.setItem("lastRead", lastRead);

  animate();
  updateUI();
}

function updateUI() {
  streakEl.textContent = streak;

  if (lastRead === getToday()) {
    statusEl.textContent = "✔ You read today";
  } else {
    statusEl.textContent = "⚠ No reading logged today";
  }

  // progress bar (7-day cycle)
  let progress = (streak % 7) / 7 * 100;
  progressBar.style.width = progress + "%";
}

function animate() {
  widget.classList.add("active");

  setTimeout(() => {
    widget.classList.remove("active");
  }, 200);
}

updateUI();