const notesArea = document.getElementById("notes-area");
const saveBtn = document.getElementById("save-notes");
const msg = document.getElementById("save-msg");

// Load saved notes
notesArea.value = localStorage.getItem("myNotes") || "";

// Save notes
saveBtn.onclick = () => {
  localStorage.setItem("myNotes", notesArea.value);
  msg.textContent = "✅ Notes saved";
  setTimeout(() => msg.textContent = "", 1500);
};