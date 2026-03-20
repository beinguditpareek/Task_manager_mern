import { useEffect, useState } from "react";
import {
  getTasks,
  createTask,
  deleteTask,
  updateTask,
} from "../service/api";
import TaskCard from "../components/Taskcard";
import TaskForm from "../components/TaskForm";
import { logoutUser } from "../service/api";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null); 
  const [filters, setFilters] = useState({
  status: "",
  priority: "",
  search: "",
  sort: "",
});
const buildQuery = () => {
  let query = "?";

  if (filters.status) query += `status=${filters.status}&`;
  if (filters.priority) query += `priority=${filters.priority}&`;
  if (filters.search) query += `search=${filters.search}&`;
  if (filters.sort) query += `sort=${filters.sort}&`;

  return query;
};

 const fetchTasks = async () => {
  const query = buildQuery();
  const res = await getTasks(query);
  setTasks(res.data || []);
};
const navigate = useNavigate();

const handleLogout = async () => {
  const res = await logoutUser();

  if (res.success) {
    localStorage.removeItem("isLoggedIn");
    navigate("/"); // login page
  } else {
    alert("Logout failed");
  }
};
  useEffect(() => {
    fetchTasks();
  }, [filters]);

 
  const handleCreate = async (data) => {
    await createTask(data);
    fetchTasks();
  };

 
  const handleUpdate = async (data) => {
    await updateTask(editingTask._id, data);
    setEditingTask(null); // reset
    fetchTasks();
  };


  const handleDelete = async (id) => {
    await deleteTask(id);
    fetchTasks();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Dashboard</h2>

      <div style={{ marginBottom: "20px" }}>
  
  {/* SEARCH */}
  <input
    placeholder="Search by title"
    onChange={(e) =>
      setFilters({ ...filters, search: e.target.value })
    }
  />

  {/* STATUS FILTER */}
  <select
    onChange={(e) =>
      setFilters({ ...filters, status: e.target.value })
    }
  >
    <option value="">All Status</option>
    <option value="todo">Todo</option>
    <option value="in-progress">In Progress</option>
    <option value="done">Done</option>
  </select>

  {/* PRIORITY FILTER */}
  <select
    onChange={(e) =>
      setFilters({ ...filters, priority: e.target.value })
    }
  >
    <option value="">All Priority</option>
    <option value="low">Low</option>
    <option value="medium">Medium</option>
    <option value="high">High</option>
  </select>

  {/* SORT */}
  <select
    onChange={(e) =>
      setFilters({ ...filters, sort: e.target.value })
    }
  >
    <option value="">Sort</option>
    <option value="latest">Latest</option>
    <option value="priority">Priority</option>
  </select>

</div>

      
      <TaskForm
        onCreate={handleCreate}
        onUpdate={handleUpdate}
        editingTask={editingTask}
      />

      <div style={{ marginTop: "20px" }}>
        {tasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onDelete={handleDelete}
            onEdit={setEditingTask} 
          />
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
 
  <button onClick={handleLogout}>Logout</button>
</div>
    </div>
  );
};

export default Dashboard;