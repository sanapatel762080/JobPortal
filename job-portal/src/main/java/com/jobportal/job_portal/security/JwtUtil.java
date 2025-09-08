package com.jobportal.job_portal.security;

//JwtUtil.java
import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Component;

import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.util.Date;

@Component
public class JwtUtil {

	// Constant secret key (at least 64 bytes for HS512)
	private final String secret = "my-super-long-secret-key-that-is-at-least-64-bytes-long-for-hs512";
	private final Key jwtSecret = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
	private final long jwtExpirationMs = 24 * 60 * 60 * 1000; // 24 hours

	// Generate token
	public String generateToken(String username) {
		return Jwts.builder().setSubject(username).setIssuedAt(new Date())
				.setExpiration(new Date(System.currentTimeMillis() + jwtExpirationMs)).signWith(jwtSecret).compact();
	}

	// Get username from token
	public String getUsernameFromToken(String token) {
		return Jwts.parserBuilder().setSigningKey(jwtSecret).build().parseClaimsJws(token).getBody().getSubject();
	}

	// Validate token
	public boolean validateToken(String token) {
		try {
			Jwts.parserBuilder().setSigningKey(jwtSecret).build().parseClaimsJws(token);
			return true;
		} catch (JwtException | IllegalArgumentException e) {
			return false;
		}
	}
}
