import API from "./axios";

export const getInvoices = async () => {
    return await API.get("/invoices");
};

export const createInvoice = async (data) => {
    return await API.post("/invoices", data);
};

export const updateInvoice = async (id, data) => {
    return await API.put(`/invoices/${id}`, data);
};

export const deleteInvoice = async (id) => {
    return await API.delete(`/invoices/${id}`);
};