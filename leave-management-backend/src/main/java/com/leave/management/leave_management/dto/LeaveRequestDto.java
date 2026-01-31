package com.leave.management.leave_management.dto;

import jakarta.persistence.Entity;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
@Getter
@Setter
public class LeaveRequestDto {
    public LocalDate startDate;
    public LocalDate endDate;
    public String reason;
}
