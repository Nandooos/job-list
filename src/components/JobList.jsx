import  { useEffect, useState } from "react";
import { fetchJobs } from "../services/Jobservice";

function JobList() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
 
  const loadJobs = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchJobs();
      setJobs(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  return (
    <div className="job-list-container">
      <h2>Job Listings</h2>
      {loading && <div className="spinner"></div>}
      {error && <div className="error">Error: {error}</div>}
      {!loading && !error && (
        <ul>
          {jobs.map((job) => (
            <li key={job.id}>
              <h3>{job.title}</h3>
              <p>{job.company}</p>
              <small>{job.location}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default JobList;