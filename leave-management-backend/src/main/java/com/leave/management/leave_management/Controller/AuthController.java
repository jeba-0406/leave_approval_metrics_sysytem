package com.leave.management.leave_management.Controller;

import com.leave.management.leave_management.Repository.UserRepository;
import com.leave.management.leave_management.dto.LoginRequestDto;
import com.leave.management.leave_management.dto.LoginResponseDto;
import com.leave.management.leave_management.model.User;
import com.leave.management.leave_management.security.JwtUtil;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthController(UserRepository userRepository,
                          PasswordEncoder passwordEncoder,
                          JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        try {
            System.out.println("REGISTER CONTROLLER HIT - Email: " + user.getEmail());

            if (userRepository.findByEmail(user.getEmail()).isPresent()) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body(createErrorResponse("User already exists"));
            }

            user.setPassword(passwordEncoder.encode(user.getPassword()));

            User savedUser = userRepository.save(user);
            System.out.println("User registered successfully: " + savedUser.getEmail());

            Map<String, Object> response = new HashMap<>();
            response.put("message", "User registered successfully");
            response.put("email", savedUser.getEmail());
            return ResponseEntity.ok(response);

        } catch (Exception e) {
            System.err.println("Error in register: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse(e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequestDto request) {
        try {
            System.out.println("=== LOGIN DEBUG ===");
            System.out.println("Email from request: '" + request.getEmail() + "'");
            System.out.println("Password from request: '" + request.getPassword() + "'");

            // Find user
            User user = userRepository.findByEmail(request.getEmail())
                    .orElseThrow(() -> {
                        System.out.println("❌ User not found with email: " + request.getEmail());
                        return new RuntimeException("User not found");
                    });

            System.out.println("✅ User found: " + user.getEmail());
            System.out.println("User role: " + user.getRole());
            System.out.println("Stored password hash: " + user.getPassword());

            // Check password
            boolean passwordMatches = passwordEncoder.matches(request.getPassword(), user.getPassword());
            System.out.println("Password matches: " + passwordMatches);

            if (!passwordMatches) {
                System.out.println("❌ Password mismatch for user: " + user.getEmail());
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(createErrorResponse("Invalid credentials"));
            }

            System.out.println("✅ Password matched, generating token...");

            // Generate token
            String token = jwtUtil.generateToken(
                    user.getEmail(),
                    user.getRole().name()
            );

            System.out.println("✅ Token generated successfully");

            LoginResponseDto response = new LoginResponseDto();
            response.setToken(token);
            response.setRole(user.getRole().name());
            return ResponseEntity.ok(response);

        } catch (Exception e) {
            System.err.println("❌ Error in login: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse(e.getMessage()));
        }
    }

    private Map<String, String> createErrorResponse(String message) {
        Map<String, String> error = new HashMap<>();
        error.put("error", message);
        return error;
    }
}