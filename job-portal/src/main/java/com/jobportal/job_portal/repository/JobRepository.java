package com.jobportal.job_portal.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.jobportal.job_portal.model.Job;
import java.util.List;

public interface JobRepository extends JpaRepository<Job, Long> {
	List<Job> findByEmployerId(Long employerId);
}
