import React, { useEffect, useState } from "react";
import API from "../services/api";

export default function ApplicationList({ jobId }) {
  const [applications, setApplications] = useState([]);
  const token = localStorage.getItem("token");

  const fetchApplications = () => {
    API.get(`/applications/job/${jobId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => setApplications(res.data))
      .catch((err) => console.error("Error fetching applications:", err));
  };

  useEffect(() => {
    fetchApplications();
  }, [jobId]);

  const updateStatus = (appId, status) => {
    API.put(`/applications/${appId}/status?value=${status}`, {}, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(() => {
        alert(`✅ Application ${status}`);
        fetchApplications();
      })
      .catch((err) => {
        console.error("Error updating status:", err);
        if (err.response) {
          alert(err.response.data);
        } else {
          alert("❌ Failed to update status. Try again.");
        }
      });
  };

  const downloadResume = (appId) => {
    API.get(`/applications/resume/${appId}`, {
      headers: { Authorization: `Bearer ${token}` },
      responseType: "blob",
    })
      .then((res) => {
        const contentDisposition = res.headers["content-disposition"];
        let fileName = "resume.pdf";

        if (contentDisposition) {
          const match = contentDisposition.match(/filename="(.+)"/);
          if (match && match.length > 1) {
            fileName = match[1];
          }
        }

        const url = window.URL.createObjectURL(new Blob([res.data]));
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", fileName);
        document.body.appendChild(link);
        link.click();
        link.remove();
      })
      .catch((err) => {
        console.error("Error downloading resume:", err);
        alert("❌ Failed to download resume.");
      });
  };

  return (
    <div className="mt-3">
      {applications.length === 0 ? (
        <p className="text-muted">No applications yet.</p>
      ) : (
        <div className="row g-3">
          {applications.map((app) => (
            <div key={app.id} className="col-md-6">
              <div className="card shadow-sm border-0 h-100">
                <div className="card-body">

                  <h5 className="fw-bold mb-1">{app.applicant.name}</h5>
                  <p className="text-muted mb-2">{app.applicant.email}</p>

                  <span
                    className={`badge px-3 py-2 mb-3 ${app.status === "ACCEPTED"
                      ? "bg-success"
                      : app.status === "REJECTED"
                        ? "bg-danger"
                        : "bg-warning text-dark"
                      }`}
                  >
                    {app.status}
                  </span>

                  {/* Action Buttons */}
                  <div className="d-flex gap-2 flex-wrap">
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => updateStatus(app.id, "ACCEPTED")}
                    >
                      ✅ Accept
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => updateStatus(app.id, "REJECTED")}
                    >
                      ❌ Reject
                    </button>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => downloadResume(app.id)}
                    >
                      📄 Download Resume
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
