package com.leave.management.leave_management.Controller;


import com.leave.management.leave_management.Service.LeaveRequestService;
import com.leave.management.leave_management.dto.LeaveRequestDto;
import com.leave.management.leave_management.model.LeaveRequest;
import org.springframework.http.RequestEntity;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;

import java.util.List;

import static org.springframework.http.ResponseEntity.ok;

@RestController
@RequestMapping("/api/leaves")
public class LeaveRequestController {
    private final LeaveRequestService service;

    public LeaveRequestController(LeaveRequestService service){
        this.service = service;
    }

    @PostMapping("/applyLeave")
    @PreAuthorize("hasRole('EMPLOYEE')")
    public ResponseEntity<LeaveRequest> apply(Authentication auth, RequestEntity<LeaveRequestDto> request){
        LeaveRequestDto dto = request.getBody();
        LeaveRequest saved = service.applyLeave(auth.getName(),dto);

        return ResponseEntity.ok(saved);
    }
    @PreAuthorize("hasRole('EMPLOYEE')")
    @GetMapping("/my")
    public ResponseEntity<List<LeaveRequest>> myLeaves(Authentication auth) {
        return ResponseEntity.ok(service.myLeaves(auth.getName()));
    }
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<LeaveRequest>> allLeaves() {
        return ResponseEntity.ok(service.allLeaves());
    }
    @PutMapping("/{id}/approve")

    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<LeaveRequest> approve(@PathVariable Long id) {
        return ResponseEntity.ok(service.approve(id));
    }
    @PutMapping("/{id}/reject")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<LeaveRequest> reject(@PathVariable Long id) {
        return ResponseEntity.ok(service.reject(id));
    }
}


