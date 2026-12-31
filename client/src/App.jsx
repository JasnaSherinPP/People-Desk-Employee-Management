import React from "react";
import { useEffect, useState } from "react";
//import "./App.css";

const API = "http://localhost:5000/api/employees";

function App() {
    const [employees, setEmployees] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [search, setSearch] = useState("");
    const [form, setForm] = useState({
        employeeId: "",
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        department: "Engineering",
        position: "",
        status: "Active"
    });

    // Get employees from MongoDB
    const getEmployees = async () => {
        try {
            const response = await fetch(API);
            const data = await response.json();
            setEmployees(data);
        } catch (error) {
            console.log("Error loading employees:", error);
        }
    };

    useEffect(() => {
        getEmployees();
    }, []);

    //   add status calculation
    const totalEmployees = employees.length;

    const activeEmployees = employees.filter(
        (employee) => employee.status === "Active"
    ).length;

    const onLeaveEmployees = employees.filter(
        (employee) => employee.status === "On Leave"
    ).length;

    const inactiveEmployees = employees.filter(
        (employee) => employee.status === "Inactive"
    ).length;

    // Update form values
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // Add employee
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                editingId ? `${API}/${editingId}` : API,
                {
                    method: editingId ? "PUT" : "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(form)
                }
            );
            if (!response.ok) {
                const result = await response.json();
                alert(result.message || "Unable to add employee");
                return;
            }

            alert(editingId ? "Employee updated successfully!" : "Employee added successfully!");

            setForm({
                employeeId: "",
                firstName: "",
                lastName: "",
                email: "",
                phone: "",
                department: "Engineering",
                position: "",
                status: "Active"
            });

            setEditingId(null);
            setShowForm(false);
            getEmployees();

        } catch (error) {
            alert("Server connection failed");
        }
    };

    // Edit employee
    const handleEdit = (employee) => {
        setEditingId(employee._id);

        setForm({
            employeeId: employee.employeeId,
            firstName: employee.firstName,
            lastName: employee.lastName,
            email: employee.email,
            phone: employee.phone || "",
            department: employee.department,
            position: employee.position,
            status: employee.status
        });

        setShowForm(true);
    };

    // Delete employee
    const handleDelete = async (id) => {
        if (!window.confirm("Delete this employee?")) return;

        try {
            const response = await fetch(`${API}/${id}`, {
                method: "DELETE"
            });

            if (!response.ok) {
                alert("Unable to delete employee");
                return;
            }

            alert("Employee deleted successfully!");
            getEmployees();

        } catch (error) {
            alert("Server connection failed");
        }
    };

    return (
        <div className="app" id="dashboard">
            {/* nav bar */}
            <header className="navbar">

                <div className="brand">
                    <span className="brand-icon">👥</span>
                    <h2 className="logo">PeopleDesk</h2>
                </div>

                <nav>
                    <a href="#dashboard">Dashboard</a>
                    <a href="#employees">Employees</a>
                </nav>

                <button onClick={() => {
                    setEditingId(null);
                    setShowForm(true);
                }}>
                    + Add Employee
                </button>

            </header>

            <h1>PeopleDesk</h1>
            <p>Employee Management System</p>

            <button onClick={() => setShowForm(!showForm)}>
                {showForm ? "Close Form" : "Add Employee"}
            </button>


            {showForm && (
                <div className="form-overlay">
                    <div className="form-popup">

                        <h2>{editingId ? "Edit Employee" : "Add Employee"}</h2>

                        <form onSubmit={handleSubmit}>

                            <input name="employeeId" placeholder="Employee ID" value={form.employeeId} onChange={handleChange} required />

                            <input name="firstName" placeholder="First Name" value={form.firstName} onChange={handleChange} required />

                            <input name="lastName" placeholder="Last Name" value={form.lastName} onChange={handleChange} required />

                            <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />

                            <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />

                            <select name="department" value={form.department} onChange={handleChange}>
                                <option>Engineering</option>
                                <option>Human Resources</option>
                                <option>Finance</option>
                                <option>Marketing</option>
                                <option>Operations</option>
                                <option>Sales</option>
                                <option>Design</option>
                            </select>

                            <input name="position" placeholder="Job Title" value={form.position} onChange={handleChange} required />

                            <select name="status" value={form.status} onChange={handleChange}>
                                <option>Active</option>
                                <option>On Leave</option>
                                <option>Inactive</option>
                            </select>

                            <button type="submit">
                                {editingId ? "Update Employee" : "Save Employee"}
                            </button>

                        </form>

                        <button type="button" onClick={() => {
                            setShowForm(false);
                            setEditingId(null);
                        }}>
                            Close
                        </button>

                    </div>
                </div>
            )}

            {/* adding status card */}
            <div className="stats-container">

                <div className="stat-card">
                    <h3>Total Employees</h3>
                    <h1>{totalEmployees}</h1>
                </div>

                <div className="stat-card">
                    <h3>Active Employees</h3>
                    <h1>{activeEmployees}</h1>
                </div>

                <div className="stat-card">
                    <h3>On Leave</h3>
                    <h1>{onLeaveEmployees}</h1>
                </div>

                <div className="stat-card">
                    <h3>Inactive</h3>
                    <h1>{inactiveEmployees}</h1>
                </div>

            </div>

            <h2 id="employees">Employee Directory</h2>

            <input
                className="search-input"
                type="text"
                placeholder="Search employees..."
                onChange={(e) => setSearch(e.target.value)}
            />

            {employees.length === 0 ? (
                <p>No employees found.</p>
            ) : (
                <div className="employee-list">
                    {employees
                        .filter((employee) =>
                            `${employee.firstName} ${employee.lastName} ${employee.employeeId} ${employee.email} ${employee.department}`
                                .toLowerCase()
                                .includes(search.toLowerCase())
                        )
                        .map((employee) => (
                            <div className="employee-card" key={employee._id}>

                                <h3>
                                    {employee.firstName} {employee.lastName}
                                </h3>

                                <p>Employee ID: {employee.employeeId}</p>
                                <p>Email: {employee.email}</p>
                                <p>Department: {employee.department}</p>
                                <p>Position: {employee.position}</p>

                                <p>
                                    Status:{" "}
                                    <span className={`status-badge ${employee.status.toLowerCase().replace(" ", "-")}`}>
                                        {employee.status}
                                    </span>
                                </p>

                                <button onClick={() => handleEdit(employee)}>
                                    Edit
                                </button>

                                <button onClick={() => handleDelete(employee._id)}>
                                    Delete
                                </button>

                            </div>
                        ))}
                </div>
            )}

            {/* footer */}
            <footer className="footer">
                <h3>👥 PeopleDesk</h3>
                <p>A centralized platform for efficient workforce management and employee administration.</p>
                <p>© 2026 PeopleDesk. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default App;