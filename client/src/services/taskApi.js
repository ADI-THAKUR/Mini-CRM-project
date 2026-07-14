import API from "./axios";

// Get All Tasks
export const getTasks = async () => {
    return await API.get("/tasks");
};

// Create Task
export const createTask = async (data) => {
    return await API.post("/tasks", data);
};

// Update Task
export const updateTask = async (id, data) => {
    return await API.put(`/tasks/${id}`, data);
};

// Delete Task
export const deleteTask = async (id) => {
    return await API.delete(`/tasks/${id}`);
};