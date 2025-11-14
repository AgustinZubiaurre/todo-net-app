import { useEffect, useState } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "./services/taskService";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ title: "", description: "", priority: 1, dueDate: new Date().toISOString().slice(0, 10) });
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editingTask, setEditingTask] = useState({});

  useEffect(() => {
    getTasks().then(setTasks);
  }, []);

  async function handleAdd() {
    if (!newTask.title) return;
    const task = await createTask({ ...newTask, isCompleted: false });
    setTasks([...tasks, task]);
    setNewTask({ title: "", description: "", priority: 1, dueDate: new Date().toISOString().slice(0, 10) });
  }

  async function handleDelete(id) {
    await deleteTask(id);
    setTasks(tasks.filter(t => t.id !== id));
  }

  async function handleToggle(task) {
    const updated = { ...task, isCompleted: !task.isCompleted };
    await updateTask(task.id, updated);
    setTasks(tasks.map(t => (t.id === task.id ? updated : t)));
  }

  function startEditing(task) {
    setEditingTaskId(task.id);
    setEditingTask({ ...task, 
    dueDate: task.dueDate || new Date().toISOString().split("T")[0] });
  }

  function cancelEditing() {
    setEditingTaskId(null);
    setEditingTask({});
  }

  async function saveEditing() {
    await updateTask(editingTaskId, editingTask);
    setTasks(tasks.map(t => (t.id === editingTaskId ? editingTask : t)));
    cancelEditing();
  }

  function getPriorityColor(priority) {
    switch (priority) {
      case 1: return "bg-green-100 text-green-800";
      case 2: return "bg-yellow-100 text-yellow-800";
      case 3: return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200 p-4">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-6">
      <div className="bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-100 p-3 rounded-lg text-center font-medium">
      .NET 8, ASP.NET Core, EF Core, React, TailwindCSS, Vite
      </div>
        <h1 className="text-3xl font-bold mb-6 text-center">Task Manager</h1>

        <div className="flex flex-wrap gap-2 mb-6">
          <input
            className="flex-1 min-w-[150px] border rounded p-2"
            placeholder="Title"
            value={newTask.title}
            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
          />
          <input
            className="flex-1 min-w-[150px] border rounded p-2"
            placeholder="Description"
            value={newTask.description}
            onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
          />
          <input
            type="date"
            className="border rounded p-2 min-w-[130px]"
            value={newTask.dueDate}
            onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
          />
          <select
            className="border rounded p-2 min-w-[100px]"
            value={newTask.priority}
            onChange={(e) => setNewTask({ ...newTask, priority: parseInt(e.target.value) })}
          >
            <option value={1}>Low</option>
            <option value={2}>Medium</option>
            <option value={3}>High</option>
          </select>
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600" onClick={handleAdd}>
            Add
          </button>
        </div>

        <ul className="space-y-3 max-h-[60vh] overflow-y-auto">
          {tasks.map(task => (
            <li
              key={task.id}
              className={`flex flex-col md:flex-row md:items-center gap-3 p-3 rounded-lg shadow ${getPriorityColor(task.priority)}`}
            >
              <div className="flex items-center gap-3 w-full">
                <input
                  type="checkbox"
                  checked={task.isCompleted}
                  onChange={() => handleToggle(task)}
                  className="h-5 w-5"
                />

                {editingTaskId === task.id ? (
                  <div className="flex flex-wrap gap-2 flex-1">
                    <input
                      className="flex-1 min-w-[120px] border rounded p-2"
                      value={editingTask.title}
                      onChange={(e) => setEditingTask({ ...editingTask, title: e.target.value })}
                    />
                    <input
                      className="flex-1 min-w-[120px] border rounded p-2"
                      value={editingTask.description}
                      onChange={(e) => setEditingTask({ ...editingTask, description: e.target.value })}
                    />
                    <input
                      type="date"
                      className="border rounded p-2 min-w-[130px]"
                      value={editingTask.dueDate || ""}
                      onChange={(e) => setEditingTask({ ...editingTask, dueDate: e.target.value })}
                    />
                    <select
                      className="border rounded p-2 min-w-[100px]"
                      value={editingTask.priority}
                      onChange={(e) => setEditingTask({ ...editingTask, priority: parseInt(e.target.value) })}
                    >
                      <option value={1}>Low</option>
                      <option value={2}>Medium</option>
                      <option value={3}>High</option>
                    </select>
                  </div>
                ) : (
                  <span className={`flex-1 ${task.isCompleted ? "line-through text-gray-500" : ""}`}>
                    <strong>{task.title}</strong> - {task.description} (Priority: {task.priority}) - Due: {new Date(task.dueDate).toLocaleDateString()}
                  </span>
                )}
              </div>

              {editingTaskId === task.id ? (
                <div className="flex gap-2 mt-2 md:mt-0">
                  <button className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600" onClick={saveEditing}>
                    Save
                  </button>
                  <button className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400" onClick={cancelEditing}>
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="flex gap-2 mt-2 md:mt-0">
                  <button className="bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-500" onClick={() => startEditing(task)}>Edit</button>
                  <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600" onClick={() => handleDelete(task.id)}>Delete</button>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
