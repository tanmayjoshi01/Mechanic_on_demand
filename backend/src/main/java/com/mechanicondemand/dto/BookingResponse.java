package com.mechanicondemand.dto;

import com.mechanicondemand.enums.BookingStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BookingResponse {
    
    private Long id;
    private Long customerId;
    private String customerName;
    private String customerEmail;
    private Long mechanicId;
    private String mechanicName;
    private String mechanicEmail;
    private String serviceType;
    private String issueDescription;
    private LocalDateTime scheduledDate;
    private BookingStatus status;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private String customerAddress;
    private String customerPhone;
    private Integer estimatedDuration;
    private Integer actualDuration;
    private BigDecimal totalCost;
}
