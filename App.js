import { useEffect, useState } from "react";
import JobForm from "./JobForm";
import JobList from "./JobList";

export default function App() {
  const [jobs, setJobs] = useState([]);
  const [editJob, setEditJob] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("jobs"));
    if (data) setJobs(data);
  }, []);

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  const addJob = (job) => {
    setJobs([...jobs, { ...job, id: Date.now() }]);
  };

  const updateJob = (updatedJob) => {
    setJobs(jobs.map(j => j.id === updatedJob.id ? updatedJob : j));
    setEditJob(null);
  };

  const deleteJob = (id) => {
    setJobs(jobs.filter(j => j.id !== id));
  };

  return (
    <div className="container">
      <h1>Job Application Tracker</h1>

      <JobForm
        addJob={addJob}
        editJob={editJob}
        updateJob={updateJob}
      />

      <JobList
        jobs={jobs}
        onEdit={setEditJob}
        onDelete={deleteJob}
      />
    </div>
  );
}
