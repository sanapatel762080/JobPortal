import React, { useEffect, useState } from 'react';
import API from '../services/api';
import JobCard from './JobCard';

export default function JobList() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    API.get('/jobs')
      .then(res => setJobs(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="row">
      {jobs.map(job => (
        <div className="col-md-4 mb-3" key={job.id}>
          <JobCard job={job} />
        </div>
      ))}
    </div>
  );
}
