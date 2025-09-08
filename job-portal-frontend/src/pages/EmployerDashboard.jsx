import React, { useEffect, useState } from "react";
import API from "../services/api";
import ApplicationList from "../components/ApplicationList";
import { useNavigate } from "react-router-dom";

export default function EmployerDashboard() {
  const [jobs, setJobs] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);
  const token = localStorage.getItem("token");
  const employerId = localStorage.getItem("userId");
  const navigate = useNavigate();

  useEffect(() => {
    if (!employerId || !token) {
      navigate("/login");
    } else {
      fetchJobs();
    }
  }, []);

  const fetchJobs = () => {
    API.get(`/jobs/employer/${employerId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => setJobs(res.data))
      .catch((err) => console.error(err));
  };

  const postJob = (e) => {
    e.preventDefault();
    API.post(
      `/jobs/post/${employerId}`,
      { title, description, location },
      { headers: { Authorization: `Bearer ${token}` } }
    )
      .then(() => {
        alert("✅ Job posted successfully!");
        setTitle("");
        setDescription("");
        setLocation("");
        fetchJobs();
      })
      .catch((err) => {
        console.error(err);
        alert("❌ Failed to post job.");
      });
  };

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold text-primary">💼 Employer Dashboard</h1>
        <p className="text-muted fs-5">
          Post new jobs, manage applicants, and review applications.
        </p>
      </div>

      <section className="mb-5">
        <h3 className="fw-bold mb-3 border-start border-4 border-primary ps-3">
          Post a New Job
        </h3>
        <form onSubmit={postJob} className="mb-4">
          <div className="row g-3">
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Job Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />
            </div>
            <div className="col-md-4 d-flex">
              <button className="btn btn-success w-100">Post Job</button>
            </div>
            <div className="col-12">
              <textarea
                className="form-control"
                placeholder="Job Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="3"
                required
              />
            </div>
          </div>
        </form>
      </section>

      <section>
        <h3 className="fw-bold mb-4 border-start border-4 border-success ps-3">
          Your Jobs & Applicants
        </h3>
        {jobs.length === 0 ? (
          <p className="text-muted text-center">🚫 No jobs posted yet.</p>
        ) : (
          jobs.map((job) => (
            <div key={job.id} className="card mb-4 shadow-lg rounded-4">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="fw-bold">{job.title}</h5>
                  <button
                    className="btn btn-outline-primary btn-sm"
                    onClick={() =>
                      setSelectedJob(selectedJob === job.id ? null : job.id)
                    }
                  >
                    {selectedJob === job.id ? "Hide Applicants" : "View Applicants"}
                  </button>
                </div>
                <p className="text-muted mb-2">
                  {job.description.length > 150
                    ? job.description.substring(0, 150) + "..."
                    : job.description}
                </p>
                <p>
                  <span className="badge bg-light text-dark">📍 {job.location}</span>
                </p>

                {/* Applicants List */}
                {selectedJob === job.id && (
                  <div className="mt-4">
                    <ApplicationList jobId={job.id} />
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
