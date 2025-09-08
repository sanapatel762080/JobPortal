import React, { useEffect, useState } from "react";
import API from "../services/api";
import ApplyJob from "../components/ApplyJob";

export default function ApplicantDashboard() {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [filterStatus, setFilterStatus] = useState("ALL");
  const token = localStorage.getItem("token");


  const fetchJobs = () => {
    API.get("/jobs")
      .then((res) => setJobs(res.data))
      .catch((err) => console.error(err));
  };


  const fetchApplications = () => {
    API.get("/applications/my-applications")
      .then((res) => setApplications(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchJobs();
    fetchApplications();
  }, []);


  const withdrawApplication = (appId) => {
    if (!window.confirm("Are you sure you want to withdraw this application?")) return;

    API.put(`/applications/${appId}/withdraw`, {}, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(() => {
        alert("✅ Application withdrawn successfully!");
        fetchApplications();
      })
      .catch((err) => {
        console.error(err);
        alert("❌ Failed to withdraw application.");
      });
  };


  const filteredApplications =
    filterStatus === "ALL"
      ? applications
      : applications.filter((app) => app.status === filterStatus);

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold text-primary">🎯 Applicant Dashboard</h1>
        <p className="text-muted fs-5">
          Browse jobs, apply instantly, and track your application progress.
        </p>
      </div>

      <section className="mb-5">
        <h3 className="fw-bold mb-4 border-start border-4 border-primary ps-3">
          Available Jobs
        </h3>
        <div className="row g-4">
          {jobs.length === 0 ? (
            <p className="text-muted text-center">
              🚫 No jobs available at the moment. Check back soon!
            </p>
          ) : (
            jobs.map((job) => (
              <div key={job.id} className="col-md-6 col-lg-4">
                <div className="card h-100 shadow-lg border-0 rounded-4 hover-card">
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title fw-bold text-dark">{job.title}</h5>
                    <p className="card-text text-muted flex-grow-1">
                      {job.description.length > 120
                        ? job.description.substring(0, 120) + "..."
                        : job.description}
                    </p>
                    <p className="mb-2">
                      <span className="badge bg-light text-dark">📍 {job.location}</span>
                    </p>
                    <ApplyJob jobId={job.id} fetchApplications={fetchApplications} />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <section>
        <h3 className="fw-bold mb-3 border-start border-4 border-success ps-3">
          Your Applications
        </h3>

        {applications.length > 0 && (
          <div className="mb-3 d-flex justify-content-end">
            <select
              className="form-select w-auto"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="ALL">All</option>
              <option value="APPLIED">Applied</option>
              <option value="UNDER_REVIEW">Under Review</option>
              <option value="ACCEPTED">Accepted</option>
              <option value="REJECTED">Rejected</option>
              <option value="WITHDRAWN">Withdrawn</option>
            </select>
          </div>
        )}

        {applications.length === 0 ? (
          <p className="text-muted text-center">
            📝 You haven’t applied to any jobs yet. Start applying now!
          </p>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle shadow-sm rounded overflow-hidden">
              <thead className="table-primary">
                <tr>
                  <th>Job Title</th>
                  <th>Employer</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredApplications.map((app) => (
                  <tr key={app.id}>
                    <td className="fw-semibold">{app.job.title}</td>
                    <td>{app.job.employer.name}</td>
                    <td>
                      <span
                        className={`badge px-3 py-2 rounded-pill fs-6 ${app.status === "ACCEPTED"
                            ? "bg-success"
                            : app.status === "REJECTED"
                              ? "bg-danger"
                              : app.status === "WITHDRAWN"
                                ? "bg-warning text-dark"
                                : "bg-secondary"
                          }`}
                      >
                        {app.status}
                      </span>
                    </td>
                    <td>
                      {["APPLIED", "UNDER_REVIEW"].includes(app.status) && (
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => withdrawApplication(app.id)}
                        >
                          Withdraw
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
