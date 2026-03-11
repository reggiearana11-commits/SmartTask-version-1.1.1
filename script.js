const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Load saved tasks on startup
document.addEventListener('DOMContentLoaded', getLocalTasks);

// Show Notification
function showToast(msg) {
    const area = document.getElementById('notification-area');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerText = msg;
    area.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
}

// Logic: Add New Task
function addTask() {
    const val = taskInput.value.trim();
    if (val === "") return;

    createTaskUI(val, false);
    saveToLocal(val, false);
    taskInput.value = "";
}

// Logic: Create Task Element
function createTaskUI(text, isDone) {
    const li = document.createElement('li');
    li.innerHTML = `
        <span class="task-text ${isDone ? 'completed-text' : ''}">${text}</span>
        <div class="controls">
            <input type="checkbox" class="complete-check" ${isDone ? 'checked' : ''}>
            <span class="delete-btn">&times;</span>
        </div>
    `;

    // Feature: Mark as completed
    li.querySelector('.complete-check').addEventListener('change', (e) => {
        const span = li.querySelector('.task-text');
        span.classList.toggle('completed-text');
        updateLocalStatus(text);
        if (e.target.checked) showToast("🎉 Task Done! Great job!");
    });

    // Feature: Delete tasks
    li.querySelector('.delete-btn').addEventListener('click', () => {
        li.remove();
        removeFromLocal(text);
    });

    taskList.appendChild(li);
}

// --- Local Storage Functions (Persistent Data) ---
function saveToLocal(text, done) {
    let tasks = localStorage.getItem('tasks') ? JSON.parse(localStorage.getItem('tasks')) : [];
    tasks.push({ text, done });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function getLocalTasks() {
    let tasks = localStorage.getItem('tasks') ? JSON.parse(localStorage.getItem('tasks')) : [];
    tasks.forEach(t => createTaskUI(t.text, t.done));
}

function removeFromLocal(text) {
    let tasks = JSON.parse(localStorage.getItem('tasks'));
    localStorage.setItem('tasks', JSON.stringify(tasks.filter(t => t.text !== text)));
}

function updateLocalStatus(text) {
    let tasks = JSON.parse(localStorage.getItem('tasks'));
    tasks.forEach(t => { if (t.text === text) t.done = !t.done; });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') addTask(); });