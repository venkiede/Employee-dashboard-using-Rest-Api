import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL || "";

function MockAPI() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/mock-employees`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setUsers(data.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="page-header">
        <h1>Mock API Data</h1>
        <p>Users fetched from JSONPlaceholder external API.</p>
      </div>

      <div className="card">
        <div className="card-header">
          <h3>External Users</h3>
          <span className="badge badge-purple">{users.length} users</span>
        </div>
        <div className="table-container" style={{ maxHeight: "520px", overflowY: "auto" }}>
          {loading ? (
            <div className="spinner-wrapper">
              <div className="spinner"></div>
            </div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Website</th>
                  <th>Company</th>
                  <th>City</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td>{u.id}</td>
                    <td style={{ fontWeight: 600 }}>{u.name}</td>
                    <td>{u.username}</td>
                    <td>{u.email}</td>
                    <td>{u.phone}</td>
                    <td>{u.website}</td>
                    <td>{u.company?.name}</td>
                    <td>{u.address?.city}</td>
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

export default MockAPI;
