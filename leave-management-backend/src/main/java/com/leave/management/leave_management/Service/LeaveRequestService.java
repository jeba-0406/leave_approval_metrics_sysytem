package com.leave.management.leave_management.Service;

import com.leave.management.leave_management.Repository.LeaveRequestRepository;
import com.leave.management.leave_management.Repository.UserRepository;
import com.leave.management.leave_management.dto.LeaveRequestDto;
import com.leave.management.leave_management.model.LeaveRequest;
import com.leave.management.leave_management.model.LeaveStatus;
import com.leave.management.leave_management.model.User;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LeaveRequestService {
    private final LeaveRequestRepository leaveRepo;
    private final UserRepository userRepo;

    public LeaveRequestService(LeaveRequestRepository leaveRepo,
                               UserRepository userRepo) {
        this.leaveRepo = leaveRepo;
        this.userRepo = userRepo;
    }

    public LeaveRequest applyLeave(String email, LeaveRequestDto dto) {
        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        LeaveRequest leave = new LeaveRequest();
        leave.setUser(user);
        leave.setStartDate(dto.startDate);
        leave.setEndDate(dto.endDate);
        leave.setReason(dto.reason);
        leave.setStatus(LeaveStatus.PENDING);

        return leaveRepo.save(leave);
    }

    public List<LeaveRequest> myLeaves(String email) {
        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return leaveRepo.findByUser(user);
    }

    public LeaveRequest approve(Long id) {
        LeaveRequest leave = leaveRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Leave not found"));

        leave.setStatus(LeaveStatus.APPROVED);
        return leaveRepo.save(leave);
    }

    public LeaveRequest reject(Long id) {
        LeaveRequest leave = leaveRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Leave not found"));

        leave.setStatus(LeaveStatus.REJECTED);
        return leaveRepo.save(leave);
    }

    public List<LeaveRequest> allLeaves() {
        return leaveRepo.findAll();
    }
}
