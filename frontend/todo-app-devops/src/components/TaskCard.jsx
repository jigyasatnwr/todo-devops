import "../styles/TaskCard.css";

function TaskCard({
  task,
  deleteTask,
  toggleComplete,
  setEditingTask,
  setShowForm,
}) {

  function handleEdit() {
    setEditingTask(task);
    setShowForm(true);
  }

  return (

    <div
      className={`task-card ${
        task.completed ? "completed" : ""
      }`}
    >

      <div className="task-left">

        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleComplete(task.id)}
        />

        <div>

          <h3>{task.title}</h3>

          <p>{task.description}</p>

          <div className="badges">

            <span
              className={`priority ${task.priority.toLowerCase()}`}
            >
              {task.priority}
            </span>

            <span className="category">
              {task.category}
            </span>

            {task.dueDate && (
              <span className="date">
                📅 {task.dueDate}
              </span>
            )}

          </div>

        </div>

      </div>

      <div className="task-buttons">

        <button
          className="edit-btn"
          onClick={handleEdit}
        >
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => deleteTask(task.id)}
        >
          Delete
        </button>

      </div>

    </div>

  );
}

export default TaskCard;
