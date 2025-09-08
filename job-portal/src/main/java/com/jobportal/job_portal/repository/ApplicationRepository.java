package com.jobportal.job_portal.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.jobportal.job_portal.model.Application;
import java.util.List;


public interface ApplicationRepository extends JpaRepository<Application, Long> {

	List<Application> findByApplicantId(Long applicantId);
	List<Application> findByJobId(Long jobId);
	List<Application> findByJobIdAndJobEmployerId(Long jobId, Long employerId);
	boolean existsByJobIdAndApplicantId(Long jobId, Long applicantId);
}