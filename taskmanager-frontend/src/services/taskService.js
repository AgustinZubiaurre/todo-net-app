const API_URL = "http://localhost:5123/api/Tasks";

export async function getTasks() {
  const response = await fetch(API_URL);
  return response.json();
}

export async function createTask(task) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  });
  return response.json();
}

export async function updateTask(id, task) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  });
  return response.ok;
}

export async function deleteTask(id) {
  const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  return response.ok;
}
/*let mockTasks = [
  {
    id: 1,
    title: "Finish project",
    description: "Complete the frontend and backend",
    priority: 2,
    dueDate: "2025-11-20",
    isCompleted: false
  },
  {
    id: 2,
    title: "Prepare slides",
    description: "Slides for interview demo",
    priority: 1,
    dueDate: "2025-11-18",
    isCompleted: true
  },
  {
    id: 3,
    title: "Code review",
    description: "Review teammate's PRs",
    priority: 3,
    dueDate: "2025-11-15",
    isCompleted: false
  }
];
function simulateDelay(ms = 200) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export async function getTasks() {
  await simulateDelay();
  return [...mockTasks];
}

export async function createTask(task) {
  await simulateDelay();
  const newTask = { ...task, id: mockTasks.length + 1 };
  mockTasks.push(newTask);
  return newTask;
}

export async function updateTask(id, updatedTask) {
  await simulateDelay();
  mockTasks = mockTasks.map(t => t.id === id ? updatedTask : t);
  return updatedTask;
}

export async function deleteTask(id) {
  await simulateDelay();
  mockTasks = mockTasks.filter(t => t.id !== id);
  return true;
}*/