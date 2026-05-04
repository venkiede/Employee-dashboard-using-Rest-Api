import { useState } from "react";

const API = import.meta.env.VITE_API_URL || "";

function AddEmployee() {
  const [form, setForm] = useState({ name: "", username: "", email: "", phone: "", website: "", company: "", city: "" });
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });
    setLoading(true);

    try {
      const res = await fetch(`${API}/employees`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        setMessage({ type: "success", text: "Employee added successfully!" });
        setForm({ name: "", username: "", email: "", phone: "", website: "", company: "", city: "" });
      } else {
        setMessage({ type: "danger", text: data.message || "Failed to add employee" });
      }
    } catch {
      setMessage({ type: "danger", text: "Server error. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Add Employee</h1>
        <p>Fill in the details to register a new employee.</p>
      </div>

      <div className="card" style={{ maxWidth: "600px" }}>
        <div className="card-header">
          <h3>Employee Details</h3>
        </div>
        <div className="card-body">
          {message.text && (
            <div className={`alert alert-${message.type}`}>
              {message.type === "success" ? "✅" : "⚠️"} {message.text}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input id="name" name="name" className="form-control" placeholder="e.g. Leanne Graham" value={form.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input id="username" name="username" className="form-control" placeholder="e.g. Bret" value={form.username} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input id="email" name="email" type="email" className="form-control" placeholder="e.g. Sincere@april.biz" value={form.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input id="phone" name="phone" className="form-control" placeholder="e.g. 1-770-736-8031" value={form.phone} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="website">Website</label>
              <input id="website" name="website" className="form-control" placeholder="e.g. hildegard.org" value={form.website} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="company">Company</label>
              <input id="company" name="company" className="form-control" placeholder="e.g. Romaguera-Crona" value={form.company} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="city">City</label>
              <input id="city" name="city" className="form-control" placeholder="e.g. Gwenborough" value={form.city} onChange={handleChange} required />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Saving..." : "Add Employee"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddEmployee;
