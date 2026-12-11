import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  createEmployee,
  getEmployee,
  updateEmployee,
} from "../api/employeeApi.js";

const emptyForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  department: "",
  jobTitle: "",
  salary: "",
  joiningDate: "",
};

export default function EmployeeForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    getEmployee(id)
      .then((data) => setForm({ ...emptyForm, ...data, phone: data.phone || "" }))
      .catch(() => setServerError("Could not load employee."));
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = "First name is required";
    if (!form.lastName.trim()) e.lastName = "Last name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Email must be valid";
    if (!form.department.trim()) e.department = "Department is required";
    if (!form.jobTitle.trim()) e.jobTitle = "Job title is required";
    if (form.salary === "" || Number(form.salary) < 0)
      e.salary = "Salary must be zero or positive";
    if (!form.joiningDate) e.joiningDate = "Joining date is required";
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setServerError("");
    const v = validate();
    if (Object.keys(v).length) {
      setErrors(v);
      return;
    }
    setSaving(true);
    const payload = { ...form, salary: Number(form.salary) };
    try {
      if (isEdit) await updateEmployee(id, payload);
      else await createEmployee(payload);
      navigate("/");
    } catch (err) {
      const data = err.response?.data;
      if (data?.errors) setErrors(data.errors);
      setServerError(data?.message || "Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const field = (name, label, type = "text", extra = {}) => (
    <div className="form-group">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        value={form[name]}
        onChange={handleChange}
        className={errors[name] ? "invalid" : ""}
        {...extra}
      />
      {errors[name] && <span className="error-text">{errors[name]}</span>}
    </div>
  );

  return (
    <section className="card">
      <h2>{isEdit ? "Edit Employee" : "Add Employee"}</h2>

      {serverError && <div className="alert alert-error">{serverError}</div>}

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid">
          {field("firstName", "First Name")}
          {field("lastName", "Last Name")}
          {field("email", "Email", "email")}
          {field("phone", "Phone", "tel")}
          {field("department", "Department")}
          {field("jobTitle", "Job Title")}
          {field("salary", "Salary (INR)", "number", { min: 0, step: "1000" })}
          {field("joiningDate", "Joining Date", "date")}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? "Saving..." : isEdit ? "Update" : "Save"}
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => navigate("/")}
            disabled={saving}
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}
