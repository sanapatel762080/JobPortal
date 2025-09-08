package com.jobportal.job_portal.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;

@Entity
@Table(
    name = "applications",
    uniqueConstraints = @UniqueConstraint(columnNames = {"job_id","applicant_id"})
)
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Application {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    private Job job;
    
    @Column(name = "resume_path")
    private String resumePath; 


    @ManyToOne(optional = false)
    private User applicant;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Status status;

    // optional fields
    @Column(length = 2000)
    private String note;                // cover letter / brief message

    @Column(nullable = false, updatable = false)
    private Instant createdAt;

    @PrePersist
    void onCreate() { this.createdAt = Instant.now(); }

    public enum Status {
        APPLIED,
        UNDER_REVIEW,
        ACCEPTED,
        REJECTED,
        WITHDRAWN  
    }

	
}
