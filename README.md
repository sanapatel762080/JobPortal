# Job Portal Web Application

## Overview
This is a full-stack Job Portal web application that allows *applicants* to browse and apply for jobs, and *employers* to post jobs and manage applications. The platform also supports file uploads for resumes, application tracking, status updates, and a withdraw functionality.

---

## Features

### Applicant Features:
- View all available jobs.
- Apply for jobs with resume upload.
- Track application status (APPLIED, UNDER_REVIEW, ACCEPTED, REJECTED, WITHDRAWN).
- Withdraw applications.
- Download resume submissions (for employers viewing applicants).

### Employer Features:
- Post new jobs with title, description, and location.
- View all applicants for a job.
- Accept or reject applications.
- Download applicant resumes.

---

## Technologies Used

### Backend:
- Java 17
- Spring Boot
- Spring MVC, Spring Data JPA, Spring Security
- MySQL Database
- RESTful APIs

### Frontend:
- React 18
- Vite
- Axios for API requests
- React Router DOM for routing
- Bootstrap 5 for styling

---

## Setup & Installation

### Prerequisites:
- Java JDK 17+
- Maven
- Node.js 18+
- MySQL

### Backend Setup:
1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd backend
2. Configure MySQL database in application.properties:
spring.datasource.url=jdbc:mysql://localhost:3306/job_portal
spring.datasource.username=root
spring.datasource.password=your_password
spring.jpa.hibernate.ddl-auto=update

3. Run Spring Boot backend:
    Right click in main class file and click on 'Run as' --> 'Java Application'
    Backend API will be available at http://localhost:8080/api.


### Frontend Setup:

1. Navigate to frontend folder:cd folder_name
2. Install dependencies: npm install
3. Run development server: npm run dev
    Frontend will be available at http://localhost:5173 (in React+Vite) 

# Usage

1. Start the backend server (localhost:8080).
2. Start the frontend development server (localhost:5173).
3. Register as an Applicant or Employer.
4. Applicants can browse jobs and apply.
5. Employers can post jobs and manage applications.
