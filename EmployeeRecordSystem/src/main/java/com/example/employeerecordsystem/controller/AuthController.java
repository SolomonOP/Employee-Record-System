package com.example.employeerecordsystem.controller;

import com.example.employeerecordsystem.entity.User;
import com.example.employeerecordsystem.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    public AuthController(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        try {
            if (userRepository.findByUsername(user.getUsername()).isPresent()) {
                return ResponseEntity.status(HttpStatus.CONFLICT)
                        .body("Username already exists");
            }

            // Validate role
            if (!user.getRole().equals("HR") && !user.getRole().equals("EMPLOYEE")) {
                return ResponseEntity.badRequest()
                        .body("Invalid role. Must be HR or EMPLOYEE");
            }

            // Encrypt password
            user.setPassword(passwordEncoder.encode(user.getPassword()));

            userRepository.save(user);
            return ResponseEntity.ok("User registered successfully");
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body("Registration failed: " + e.getMessage());
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User user) {
        try {
            User found = userRepository.findByUsername(user.getUsername())
                    .orElse(null);

            if (found == null || !passwordEncoder.matches(user.getPassword(), found.getPassword())) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body("Invalid username or password");
            }

            return ResponseEntity.ok(found.getRole());
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body("Login failed: " + e.getMessage());
        }
    }
}