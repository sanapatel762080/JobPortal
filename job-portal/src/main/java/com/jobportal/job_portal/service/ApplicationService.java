package com.jobportal.job_portal.service;

import com.jobportal.job_portal.model.Application;
import com.jobportal.job_portal.model.Job;
import com.jobportal.job_portal.model.User;
import com.jobportal.job_portal.repository.ApplicationRepository;
import com.jobportal.job_portal.repository.JobRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Optional;

@Service
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final JobRepository jobRepository;

    public ApplicationService(ApplicationRepository applicationRepository,
                              JobRepository jobRepository) {
        this.applicationRepository = applicationRepository;
        this.jobRepository = jobRepository;
    }

    // -------------------- Apply for Job with Resume --------------------
    @Transactional
    public ResponseEntity<?> applyForJobWithResume(Long jobId, MultipartFile resume, Authentication authentication) throws IOException {
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        User applicant = userDetails.getUser();

        if (applicant.getRole() != User.Role.APPLICANT)
            return ResponseEntity.status(403).body("Only applicants can apply");

        Optional<Job> jobOpt = jobRepository.findById(jobId);
        if (jobOpt.isEmpty())
            return ResponseEntity.badRequest().body("Job not found");

        if (applicationRepository.existsByJobIdAndApplicantId(jobId, applicant.getId()))
            return ResponseEntity.status(409).body("Already applied");

        // Save resume
        String fileName = System.currentTimeMillis() + "_" + resume.getOriginalFilename();
        Path path = Paths.get("resumes/" + fileName);
        Files.createDirectories(path.getParent());
        Files.write(path, resume.getBytes());

        Application app = Application.builder()
                .job(jobOpt.get())
                .applicant(applicant)
                .resumePath(fileName)
                .status(Application.Status.APPLIED)
                .build();

        return ResponseEntity.ok(applicationRepository.save(app));
    }

    // -------------------- Get applications for a job (Employer) --------------------
    public ResponseEntity<?> getApplicationsForJob(Long jobId, Authentication authentication) {
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        User employer = userDetails.getUser();

        if (employer.getRole() != User.Role.EMPLOYER)
            return ResponseEntity.status(403).body("Only employers can view applications");

        Optional<Job> jobOpt = jobRepository.findById(jobId);
        if (jobOpt.isEmpty())
            return ResponseEntity.badRequest().body("Job not found");

        Job job = jobOpt.get();
        if (!job.getEmployer().getId().equals(employer.getId()))
            return ResponseEntity.status(403).body("Not your job");

        return ResponseEntity.ok(applicationRepository.findByJobIdAndJobEmployerId(jobId, employer.getId()));
    }

    // -------------------- Update status (Employer) --------------------
    @Transactional
    public ResponseEntity<?> updateApplicationStatus(Long applicationId, Application.Status newStatus, Authentication authentication) {
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        User employer = userDetails.getUser();

        if (employer.getRole() != User.Role.EMPLOYER)
            return ResponseEntity.status(403).body("Only employers can update status");

        Application app = applicationRepository.findById(applicationId)
                .orElse(null);
        if (app == null)
            return ResponseEntity.badRequest().body("Application not found");

        if (!app.getJob().getEmployer().getId().equals(employer.getId()))
            return ResponseEntity.status(403).body("You do not own this job");

        app.setStatus(newStatus);
        return ResponseEntity.ok(app);
    }

    // -------------------- Get applications for logged-in applicant --------------------
    public ResponseEntity<?> getApplicationsByApplicant(Authentication authentication) {
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        User applicant = userDetails.getUser();

        if (applicant.getRole() != User.Role.APPLICANT)
            return ResponseEntity.status(403).body("Only applicants can view applications");

        return ResponseEntity.ok(applicationRepository.findByApplicantId(applicant.getId()));
    }
}

