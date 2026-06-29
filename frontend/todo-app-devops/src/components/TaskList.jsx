import TaskCard from "./TaskCard";

function TaskList({
  tasks,
  deleteTask,
  toggleComplete,
  setEditingTask,
  setShowForm,
}) {

  if (tasks.length === 0) {
    return (
      <div className="empty">
        <h2>No Tasks Found 📭</h2>
        <p>Add your first task to get started!</p>
      </div>
    );
  }

  return (
    <div>

      {tasks.map((task) => (

        <TaskCard
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          toggleComplete={toggleComplete}
          setEditingTask={setEditingTask}
          setShowForm={setShowForm}
        />

      ))}

    </div>
  );
}

export default TaskList;