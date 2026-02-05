import { useState } from "react";

export default function JobList({ jobs, onEdit, onDelete }) {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filteredJobs = jobs.filter(job => {
    const matchStatus = filter === "All" || job.status === filter;
    const matchSearch =
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.role.toLowerCase().includes(search.toLowerCase());

    return matchStatus && matchSearch;
  });

  return (
    <div>
      <div className="controls">
        <input
          placeholder="Search company or role"
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>
      </div>

      <table>
        <thead>
          <tr>
            <th>Company</th>
            <th>Role</th>
            <th>Status</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredJobs.map(job => (
            <tr key={job.id}>
              <td>{job.company}</td>
              <td>{job.role}</td>
              <td>{job.status}</td>
              <td>{job.date || "-"}</td>
              <td>
                <button onClick={() => onEdit(job)}>Edit</button>
                <button className="delete" onClick={() => onDelete(job.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {filteredJobs.length === 0 && (
            <tr>
              <td colSpan="5" className="empty">
                No applications found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
