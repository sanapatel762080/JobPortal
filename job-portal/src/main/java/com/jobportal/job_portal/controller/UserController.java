package com.jobportal.job_portal.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.jobportal.job_portal.model.User;
import com.jobportal.job_portal.repository.UserRepository;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

	private final UserRepository userRepository;

	public UserController(UserRepository userRepository) {
		this.userRepository = userRepository;
	}

// Register user
	@PostMapping("/register")
	public ResponseEntity<User> register(@RequestBody User user) {
		return ResponseEntity.ok(userRepository.save(user));
	}

// List all users (debugging only)
	@GetMapping
	public List<User> getAllUsers() {
		return userRepository.findAll();
	}
}
