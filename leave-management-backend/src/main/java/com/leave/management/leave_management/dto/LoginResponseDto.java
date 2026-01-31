package com.leave.management.leave_management.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter

public class LoginResponseDto {
    private String token;
    private String Role;
    private String name;
}
