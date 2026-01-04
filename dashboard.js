// Load last focus session
const lastFocus = localStorage.getItem("lastFocus");
document.getElementById("last-focus").textContent = lastFocus || "Not started";

// Load tasks
const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
const taskSummary = document.getElementById("task-summary");
taskSummary.innerHTML = tasks.length
  ? tasks.map(t => `<li>${t}</li>`).join('')
  : "<li>No tasks yet</li>";

// Load notes
const notes = localStorage.getItem("myNotes") || "";
document.getElementById("notes-summary").textContent = notes
  ? notes.length > 50 ? notes.substring(0,50) + "..." : notes
  : "No notes yet";