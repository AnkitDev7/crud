import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080/api",
  headers: { "Content-Type": "application/json" },
});

export const getEmployees = (q = "") =>
  api.get("/employees", { params: q ? { q } : {} }).then((r) => r.data);

export const getEmployee = (id) =>
  api.get(`/employees/${id}`).then((r) => r.data);

export const createEmployee = (employee) =>
  api.post("/employees", employee).then((r) => r.data);

export const updateEmployee = (id, employee) =>
  api.put(`/employees/${id}`, employee).then((r) => r.data);

export const deleteEmployee = (id) =>
  api.delete(`/employees/${id}`).then((r) => r.data);
