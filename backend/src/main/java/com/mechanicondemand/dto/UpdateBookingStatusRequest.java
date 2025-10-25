package com.mechanicondemand.dto;

import com.mechanicondemand.enums.BookingStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class UpdateBookingStatusRequest {
    
    @NotNull(message = "Status is required")
    private BookingStatus status;
    
    private Integer actualDuration; // in minutes
    
    private BigDecimal totalCost;
}
