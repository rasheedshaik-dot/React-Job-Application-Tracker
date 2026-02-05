import { useEffect, useState } from "react";

export default function JobForm({ addJob, editJob, updateJob }) {
  const [job, setJob] = useState({
    company: "",
    role: "",
    status: "Applied",
    date: ""
  });

  useEffect(() => {
    if (editJob) setJob(editJob);
  }, [editJob]);

  const handleChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!job.company || !job.role) {
      alert("Company and Role are required");
      return;
    }

    editJob ? updateJob(job) : addJob(job);

    setJob({ company: "", role: "", status: "Applied", date: "" });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>{editJob ? "Edit Application" : "Add Application"}</h2>

      <input
        name="company"
        placeholder="Company Name"
        value={job.company}
        onChange={handleChange}
      />

      <input
        name="role"
        placeholder="Job Role"
        value={job.role}
        onChange={handleChange}
      />

      <select name="status" value={job.status} onChange={handleChange}>
        <option>Applied</option>
        <option>Interview</option>
        <option>Offer</option>
        <option>Rejected</option>
      </select>

      <input
        type="date"
        name="date"
        value={job.date}
        onChange={handleChange}
      />

      <button>{editJob ? "Update" : "Add"}</button>
    </form>
  );
}
