import React from 'react';
import API from '../services/api';

export default function JobCard({ job }) {
  const applyJob = () => {
    API.post(`/applications/apply/${job.id}`)
      .then(res => alert('Applied successfully!'))
      .catch(err => alert(err.response.data));
  };

  return (
    <div className="card h-100 shadow">
      <div className="card-body">
        <h5 className="card-title">{job.title}</h5>
        <p className="card-text">{job.description}</p>
        <p><strong>Location:</strong> {job.location}</p>
        <button className="btn btn-primary" onClick={applyJob}>Apply</button>
      </div>
    </div>
  );
}
