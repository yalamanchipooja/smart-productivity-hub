// Get elements
const addTaskBtn = document.getElementById('add-task');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Display tasks function
function displayTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.textContent = task.text;

    // If completed
    if(task.completed) li.classList.add('completed');

    // Toggle complete on click
    li.addEventListener('click', () => {
      tasks[index].completed = !tasks[index].completed;
      localStorage.setItem('tasks', JSON.stringify(tasks));
      displayTasks();
    });

    taskList.appendChild(li);
  });
}

// Add Task button
addTaskBtn.addEventListener('click', () => {
  const text = taskInput.value.trim();
  if(text !== '') {
    tasks.push({ text: text, completed: false });
    localStorage.setItem('tasks', JSON.stringify(tasks));
    taskInput.value = '';
    displayTasks();
  }
});

// Initial display
displayTasks();
