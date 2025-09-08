package com.jobportal.job_portal.controller;

import com.jobportal.job_portal.model.Application;
import com.jobportal.job_portal.repository.ApplicationRepository;
import com.jobportal.job_portal.service.ApplicationService;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.security.Principal;

import org.springframework.core.io.UrlResource;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    private final ApplicationService applicationService;
    private ApplicationRepository applicationRepository;

    public ApplicationController(ApplicationService applicationService, ApplicationRepository applicationRepository) {
        this.applicationService = applicationService;
        this.applicationRepository = applicationRepository;
    }

    @PostMapping("/apply/{jobId}")
    public ResponseEntity<?> applyForJob(@PathVariable Long jobId,
                                         @RequestParam("resume") MultipartFile resume,
                                         Authentication authentication) throws IOException {
        System.out.println("Authenticated user: " + authentication.getName());
        System.out.println("Authorities: " + authentication.getAuthorities());
        
        return applicationService.applyForJobWithResume(jobId, resume, authentication);
    }

    // -------------------- Employer: Get Applicants for a Job --------------------
    @GetMapping("/job/{jobId}")
    public ResponseEntity<?> getApplicationsByJob(@PathVariable Long jobId,
                                                  Authentication authentication) {
        return applicationService.getApplicationsForJob(jobId, authentication);
    }

    // -------------------- Update Application Status (Accept/Reject) --------------------
    @PutMapping("/{applicationId}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long applicationId,
                                          @RequestParam("value") Application.Status value,
                                          Authentication authentication) {
        return applicationService.updateApplicationStatus(applicationId, value, authentication);
    }

    // -------------------- Applicant: View My Applications --------------------
    @GetMapping("/my-applications")
    public ResponseEntity<?> getMyApplications(Authentication authentication) {
        return applicationService.getApplicationsByApplicant(authentication);
    }

    // -------------------- Download Resume --------------------
    @GetMapping("/resume/{applicationId}")
    public ResponseEntity<Resource> downloadResume(@PathVariable Long applicationId) throws IOException {
        Application app = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        String resumeFileName = app.getResumePath();
        if (resumeFileName == null || resumeFileName.isEmpty()) {
            return ResponseEntity.badRequest().body(null);
        }

        Path file = Paths.get("resumes/" + resumeFileName);
        if (!Files.exists(file)) {
            return ResponseEntity.notFound().build();
        }

        Resource resource = new UrlResource(file.toUri());

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + resumeFileName + "\"")
                .body(resource);
    }
    
 // -------------------- Withdraw Application --------------------
    @PutMapping("/{id}/withdraw")
    public ResponseEntity<?> withdrawApplication(@PathVariable Long id, Authentication authentication) {
        String email = authentication.getName();

        Application app = applicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        // Only applicant who owns this application can withdraw
        if (!app.getApplicant().getEmail().equals(email)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body("❌ You can only withdraw your own applications.");
        }

        // Update status to WITHDRAWN
        app.setStatus(Application.Status.WITHDRAWN);
        applicationRepository.save(app);

        return ResponseEntity.ok("✅ Application withdrawn successfully");
    }
}