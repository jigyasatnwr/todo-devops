import "../styles/Sidebar.css";

function Sidebar({ tasks }) {

  const total = tasks.length;

  const completed = tasks.filter(task => task.completed).length;

  const pending = total - completed;

  const highPriority = tasks.filter(
    task => task.priority === "High"
  ).length;

  const today = new Date().toISOString().split("T")[0];

  const todayTasks = tasks.filter(
    task => task.dueDate === today
  ).length;

  return (

    <aside className="sidebar">

      <h2>Dashboard</h2>

      <div className="stat-card">
        <h3>Total Tasks</h3>
        <p>{total}</p>
      </div>

      <div className="stat-card">
        <h3>Completed</h3>
        <p>{completed}</p>
      </div>

      <div className="stat-card">
        <h3>Pending</h3>
        <p>{pending}</p>
      </div>

      <div className="stat-card">
        <h3>High Priority</h3>
        <p>{highPriority}</p>
      </div>

      <div className="stat-card">
        <h3>Today's Tasks</h3>
        <p>{todayTasks}</p>
      </div>

    </aside>

  );
}

export default Sidebar;