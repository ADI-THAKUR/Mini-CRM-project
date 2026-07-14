import API from "./axios";

// Get All Leads
export const getLeads = async () => {
    return await API.get("/leads");
};

// Create Lead
export const createLead = async (data) => {
    return await API.post("/leads", data);
};

// Update Lead
export const updateLead = async (id, data) => {
    return await API.put(`/leads/${id}`, data);
};

// Delete Lead
export const deleteLead = async (id) => {
    return await API.delete(`/leads/${id}`);
};