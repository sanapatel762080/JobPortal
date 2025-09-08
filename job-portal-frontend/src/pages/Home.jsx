import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="container-fluid bg-light min-vh-100 d-flex flex-column justify-content-center">
      <section className="text-center py-5">
        <h1 className="display-4 fw-bold text-primary">
          🚀 Welcome to My Job Portal
        </h1>
        <p className="lead text-muted mt-3">
          Your gateway to exciting career opportunities.  
          Create an account or sign in to see your personalized job recommendations.
        </p>

        <div className="mt-4">
          <button
            type="button"
            className="btn btn-success btn-lg px-4 rounded-pill shadow"
            onClick={() => navigate("/register")}
          >
            Get Started
          </button>
        </div>
      </section>

      <section className="container my-5">
        <div className="row g-4 text-center">
          <div className="col-md-4">
            <div className="card shadow-sm border-0 rounded-4 p-4 h-100">
              <div className="fs-1 text-success">💼</div>
              <h5 className="fw-bold mt-3">Find Jobs Easily</h5>
              <p className="text-muted">
                Browse thousands of job listings tailored to your skills and interests.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm border-0 rounded-4 p-4 h-100">
              <div className="fs-1 text-primary">📄</div>
              <h5 className="fw-bold mt-3">Apply with One Click</h5>
              <p className="text-muted">
                Upload your resume and apply to multiple jobs in just seconds.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm border-0 rounded-4 p-4 h-100">
              <div className="fs-1 text-info">📊</div>
              <h5 className="fw-bold mt-3">Track Applications</h5>
              <p className="text-muted">
                Stay updated on your application status in real-time.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="text-center py-5 bg-primary text-white rounded-top-5 shadow-lg">
        <h2 className="fw-bold">Ready to Take the Next Step?</h2>
        <p className="mb-4">
          Sign up today and explore thousands of job opportunities waiting for you.
        </p>
        <button
          className="btn btn-light btn-lg px-4 rounded-pill shadow-sm"
          onClick={() => navigate("/register")}
        >
          Join Now
        </button>
      </section>
    </div>
  );
}

