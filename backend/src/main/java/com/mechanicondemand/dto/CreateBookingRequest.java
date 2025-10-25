package com.mechanicondemand.dto;

import com.mechanicondemand.enums.BookingStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Future;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class CreateBookingRequest {
    
    @NotNull(message = "Mechanic ID is required")
    private Long mechanicId;
    
    @NotBlank(message = "Service type is required")
    private String serviceType;
    
    @NotBlank(message = "Issue description is required")
    private String issueDescription;
    
    @NotNull(message = "Scheduled date is required")
    @Future(message = "Scheduled date must be in the future")
    private LocalDateTime scheduledDate;
    
    private String customerAddress;
    
    private String customerPhone;
    
    private Integer estimatedDuration; // in minutes
}



