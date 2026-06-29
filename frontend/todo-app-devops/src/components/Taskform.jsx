import { useEffect, useState } from "react";
import "../styles/TaskForm.css";
function TaskForm({
  addTask,
  editingTask,
  updateTask,
  setShowForm,
  setEditingTask,
})
 {

  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  const [priority, setPriority] = useState("Medium");

  const [category, setCategory] = useState("Personal");

  const [dueDate, setDueDate] = useState("");

  useEffect(() => {

    if (editingTask) {

      setTitle(editingTask.title);
      setDescription(editingTask.description);
      setPriority(editingTask.priority);
      setCategory(editingTask.category);
      setDueDate(editingTask.dueDate);

    }

  }, [editingTask]);

  function handleSubmit(e) {

    e.preventDefault();

    if (!title.trim()) {
      alert("Task title is required.");
      return;
    }

    const task = {
      id: editingTask ? editingTask.id : crypto.randomUUID(),

      title,

      description,

      priority,

      category,

      dueDate,

      completed: editingTask
        ? editingTask.completed
        : false,

      createdAt: editingTask
        ? editingTask.createdAt
        : Date.now(),
    };

    if (editingTask) {
  updateTask(task);
  setEditingTask(null);
} else {
  addTask(task);
}

setTitle("");
setDescription("");
setPriority("Medium");
setCategory("Personal");
setDueDate("");

setShowForm(false);
  }

  return (

    <div className="form-overlay">

      <div className="task-form">

        <h2>
          {editingTask ? "Edit Task" : "Add New Task"}
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Description"
            rows="4"
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
          />

          <select
            value={priority}
            onChange={(e) =>
              setPriority(e.target.value)
            }
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value)
            }
          >
            <option>Personal</option>
            <option>Study</option>
            <option>Work</option>
            <option>Shopping</option>
          </select>

          <input
            type="date"
            value={dueDate}
            onChange={(e) =>
              setDueDate(e.target.value)
            }
          />

          <div className="buttons">

           <button
  type="button"
  className="cancel-btn"
  onClick={() => {
    setEditingTask(null);
    setShowForm(false);
  }}
>
  Cancel
</button>

            <button
              type="submit"
              className="save-btn"
            >
              {editingTask ? "Update" : "Save"}
            </button>

          </div>

        </form>

      </div>

    </div>

  );
}

export default TaskForm;