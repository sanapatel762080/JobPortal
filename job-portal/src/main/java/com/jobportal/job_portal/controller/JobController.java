package com.jobportal.job_portal.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.jobportal.job_portal.model.Job;
import com.jobportal.job_portal.model.User;
import com.jobportal.job_portal.repository.JobRepository;
import com.jobportal.job_portal.repository.UserRepository;
import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:5173")

@RestController
@RequestMapping("/api/jobs")
public class JobController {

	private final JobRepository jobRepository;
	private final UserRepository userRepository;

	public JobController(JobRepository jobRepository, UserRepository userRepository) {
		this.jobRepository = jobRepository;
		this.userRepository = userRepository;
	}

// Employer posts a job
	@PostMapping("/post/{employerId}")
	public ResponseEntity<?> postJob(@PathVariable("employerId") Long employerId, @RequestBody Job job) {
		Optional<User> employer = userRepository.findById(employerId);
		if (employer.isEmpty() || employer.get().getRole() != User.Role.EMPLOYER) {
			return ResponseEntity.badRequest().body("Invalid employer");
		}
		job.setEmployer(employer.get());
		return ResponseEntity.ok(jobRepository.save(job));
	}

// List all jobs
	@GetMapping
	public List<Job> getAllJobs() {
		return jobRepository.findAll();
	}

// Get jobs by employer
	@GetMapping("/employer/{employerId}")
	public List<Job> getJobsByEmployer(@PathVariable("employerId") Long employerId) {
		return jobRepository.findByEmployerId(employerId);
	}
}