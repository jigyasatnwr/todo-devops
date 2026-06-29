import { useEffect, useMemo, useState } from "react";
import "./styles/App.css";


import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  

  const [tasks, setTasks] = useState([]);

  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState("all");

  const [sortBy, setSortBy] = useState("newest");

  const [showForm, setShowForm] = useState(false);

  const [editingTask, setEditingTask] = useState(null);

  

  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  

  const filteredTasks = useMemo(() => {
    let updatedTasks = [...tasks];

    
    updatedTasks = updatedTasks.filter((task) =>
      task.title.toLowerCase().includes(search.toLowerCase())
    );

    
    if (filter === "completed") {
      updatedTasks = updatedTasks.filter((task) => task.completed);
    }

    if (filter === "active") {
      updatedTasks = updatedTasks.filter((task) => !task.completed);
    }

    
    if (sortBy === "priority") {
      const order = {
        High: 1,
        Medium: 2,
        Low: 3,
      };

      updatedTasks.sort(
        (a, b) => order[a.priority] - order[b.priority]
      );
    }

    if (sortBy === "date") {
      updatedTasks.sort(
        (a, b) => new Date(a.dueDate) - new Date(b.dueDate)
      );
    }

    if (sortBy === "newest") {
      updatedTasks.sort((a, b) => b.createdAt - a.createdAt);
    }

    return updatedTasks;
  }, [tasks, search, filter, sortBy]);

  

  function addTask(task) {
  setTasks((prevTasks) => [...prevTasks, task]);
}

  function deleteTask(id) {
  setTasks((prevTasks) =>
    prevTasks.filter((task) => task.id !== id)
  );
}

  function toggleComplete(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
            }
          : task
      )
    );
  }

  function updateTask(updatedTask) {
    setTasks(
      tasks.map((task) =>
        task.id === updatedTask.id
          ? updatedTask
          : task
      )
    );

    setEditingTask(null);
  }

  return (
    <div className="app">

      <Header
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        sortBy={sortBy}
        setSortBy={setSortBy}
        setShowForm={setShowForm}
      />

      <div className="dashboard">

        <Sidebar tasks={tasks} />

        <main>

          {showForm && (
            <TaskForm
  addTask={addTask}
  editingTask={editingTask}
  updateTask={updateTask}
  setShowForm={setShowForm}
  setEditingTask={setEditingTask}
/>
          )}

          <TaskList
            tasks={filteredTasks}
            deleteTask={deleteTask}
            toggleComplete={toggleComplete}
            setEditingTask={setEditingTask}
            setShowForm={setShowForm}
          />

        </main>

      </div>

    </div>
  );
}

export default App;