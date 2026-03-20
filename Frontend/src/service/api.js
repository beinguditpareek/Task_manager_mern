const BASE_URL = "http://localhost:5000";


export const registerUser = async (data) => {
  const res = await fetch(`${BASE_URL}/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(data),
  });
const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message || "Something went wrong");
  }

  return result;};

export const loginUser = async (data) => {
  const res = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(data),
  });
   const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message || "Something went wrong");
  }

  return result;
};
export const logoutUser = async () => {
  const res = await fetch(`${BASE_URL}/logout`, {
    method: "POST",
    credentials: "include",
  });

  return res.json();
};


export const getTasks = async (query = "") => {
  const res = await fetch(`${BASE_URL}/task/all${query}`, {
    credentials: "include",
  });
  return res.json();
};

export const createTask = async (data) => {
  const res = await fetch(`${BASE_URL}/task/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(data),
  });
  return res.json();
};
export const updateTask = async (id, data) => {
  const res = await fetch(`${BASE_URL}/task/update/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(data),
  });

  return res.json();
};

export const deleteTask = async (id) => {
  const res = await fetch(`${BASE_URL}/task/delete/${id}`, {
    method: "DELETE",
    credentials: "include",
  });
  return res.json();
};