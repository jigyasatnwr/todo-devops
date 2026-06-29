import "../styles/Header.css";

function Header({
  search,
  setSearch,
  filter,
  setFilter,
  sortBy,
  setSortBy,
  setShowForm,
}) {
  return (
    <header className="header">

      <div className="header-title">
        <h1>📋 Todo Dashboard</h1>
        <p>Manage your daily tasks efficiently</p>
      </div>

      <div className="header-controls">

        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All Tasks</option>
          <option value="active">Pending</option>
          <option value="completed">Completed</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="newest">Newest</option>
          <option value="priority">Priority</option>
          <option value="date">Due Date</option>
        </select>

        <button
          className="add-btn"
          onClick={() => setShowForm(true)}
        >
          + Add Task
        </button>

      </div>

    </header>
  );
}

export default Header;