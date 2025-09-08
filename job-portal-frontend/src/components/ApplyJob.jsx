import React, { useState } from "react";
import API from "../services/api";

export default function ApplyJob({ jobId, fetchApplications }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const token = localStorage.getItem("token");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleApply = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("⚠️ Please select a resume file to apply.");
      return;
    }

    try {
      setUploading(true);
      const formData = new FormData();
      formData.append("resume", file);

      await API.post(`/applications/apply/${jobId}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      alert("✅ Applied successfully!");
      setFile(null);
      fetchApplications();
    } catch (err) {
      console.error("Error applying:", err);
      if (err.response) {
        alert(err.response.data);
      } else {
        alert("❌ Failed to apply. Please try again.");
      }
    } finally {
      setUploading(false);
    }
  };

  return (
    <form onSubmit={handleApply} className="p-3 border rounded shadow-sm bg-light">
      <div className="mb-3">
        <label className="form-label fw-bold">Upload Resume</label>
        <input
          type="file"
          accept=".pdf,.doc,.docx"
          className="form-control"
          onChange={handleFileChange}
        />
        {file && (
          <small className="text-success mt-1 d-block">
            ✅ {file.name} selected
          </small>
        )}
      </div>

      <button
        type="submit"
        className="btn btn-primary w-100"
        disabled={uploading}
      >
        {uploading ? "⏳ Applying..." : "📤 Apply with Resume"}
      </button>
    </form>
  );
}

