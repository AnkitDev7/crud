import { Link, Route, Routes } from "react-router-dom";
import EmployeeList from "./components/EmployeeList.jsx";
import EmployeeForm from "./components/EmployeeForm.jsx";

export default function App() {
  return (
    <>
      <header className="navbar">
        <Link to="/" className="brand">
          Employee Management System
        </Link>
        <nav>
          <Link to="/">Employees</Link>
          <Link to="/add" className="btn btn-primary">
            + Add Employee
          </Link>
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<EmployeeList />} />
          <Route path="/add" element={<EmployeeForm />} />
          <Route path="/edit/:id" element={<EmployeeForm />} />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </main>
    </>
  );
}
