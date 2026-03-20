import { useEffect, useState } from "react";

const TaskForm = ({ onCreate, onUpdate, editingTask }) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "todo",
    priority: "low",
  });

 
  useEffect(() => {
    if (editingTask) {
      setForm(editingTask);
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingTask) {
      onUpdate(form); // UPDATE
    } else {
      onCreate(form); // CREATE
    }

    // reset form
    setForm({
      title: "",
      description: "",
      status: "todo",
      priority: "low",
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>{editingTask ? "Edit Task" : "Create Task"}</h3>

      <input
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />

      <input
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <select
        value={form.status}
        onChange={(e) => setForm({ ...form, status: e.target.value })}
      >
        <option value="todo">Todo</option>
        <option value="in-progress">In Progress</option>
        <option value="done">Done</option>
      </select>

      <select
        value={form.priority}
        onChange={(e) => setForm({ ...form, priority: e.target.value })}
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <button type="submit">
        {editingTask ? "Update Task" : "Create Task"}
      </button>
    </form>
  );
};

export default TaskForm;