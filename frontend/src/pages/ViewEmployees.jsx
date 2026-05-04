import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL || "";

function ViewEmployees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEmployees = () => {
    setLoading(true);
    fetch(`${API}/employees`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setEmployees(data.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    
    try {
      const res = await fetch(`${API}/employees/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        fetchEmployees(); // Refresh the list
      } else {
        alert(data.message || "Failed to delete");
      }
    } catch {
      alert("Server error while deleting");
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>View Employees</h1>
        <p>All registered employees from the database.</p>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>Employee Records</h3>
          <span className="badge badge-purple">{employees.length} total</span>
        </div>
        <div className="table-container">
          {loading ? (
            <div className="spinner-wrapper">
              <div className="spinner"></div>
            </div>
          ) : employees.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📭</div>
              <h3>No employees yet</h3>
              <p>Add your first employee to see them here.</p>
            </div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Website</th>
                  <th>Company</th>
                  <th>City</th>
                  <th style={{ textAlign: "right" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp, i) => (
                  <tr key={emp._id}>
                    <td>{i + 1}</td>
                    <td style={{ fontWeight: 600 }}>{emp.name}</td>
                    <td>{emp.username}</td>
                    <td>{emp.email}</td>
                    <td>{emp.phone}</td>
                    <td>{emp.website}</td>
                    <td>
                      <span className="badge badge-purple">{emp.company}</span>
                    </td>
                    <td>{emp.city}</td>
                    <td style={{ textAlign: "right" }}>
                      <button 
                        onClick={() => handleDelete(emp._id)} 
                        className="btn btn-danger btn-sm"
                        title="Delete Employee"
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default ViewEmployees;
