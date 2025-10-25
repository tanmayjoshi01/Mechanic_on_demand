package com.mechanicondemand.dto;

import com.mechanicondemand.enums.BookingStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class NotificationMessage {
    
    private String type; // "BOOKING_CREATED", "BOOKING_UPDATED", "BOOKING_CANCELLED"
    private String title;
    private String message;
    private Long bookingId;
    private Long customerId;
    private String customerName;
    private Long mechanicId;
    private String mechanicName;
    private String serviceType;
    private BookingStatus status;
    private LocalDateTime timestamp;
    
    // Static factory methods for different notification types
    public static NotificationMessage bookingCreated(Long bookingId, String customerName, 
                                                   String mechanicName, String serviceType) {
        NotificationMessage notification = new NotificationMessage();
        notification.setType("BOOKING_CREATED");
        notification.setTitle("New Booking Request");
        notification.setMessage(String.format("New booking request from %s for %s", customerName, serviceType));
        notification.setBookingId(bookingId);
        notification.setCustomerName(customerName);
        notification.setMechanicName(mechanicName);
        notification.setServiceType(serviceType);
        notification.setStatus(BookingStatus.PENDING);
        notification.setTimestamp(LocalDateTime.now());
        return notification;
    }
    
    public static NotificationMessage bookingUpdated(Long bookingId, String customerName, 
                                                   String mechanicName, String serviceType, BookingStatus status) {
        NotificationMessage notification = new NotificationMessage();
        notification.setType("BOOKING_UPDATED");
        notification.setTitle("Booking Status Updated");
        notification.setMessage(String.format("Booking for %s has been updated to %s", serviceType, status));
        notification.setBookingId(bookingId);
        notification.setCustomerName(customerName);
        notification.setMechanicName(mechanicName);
        notification.setServiceType(serviceType);
        notification.setStatus(status);
        notification.setTimestamp(LocalDateTime.now());
        return notification;
    }
    
    public static NotificationMessage bookingCancelled(Long bookingId, String customerName, 
                                                     String mechanicName, String serviceType) {
        NotificationMessage notification = new NotificationMessage();
        notification.setType("BOOKING_CANCELLED");
        notification.setTitle("Booking Cancelled");
        notification.setMessage(String.format("Booking for %s has been cancelled by %s", serviceType, customerName));
        notification.setBookingId(bookingId);
        notification.setCustomerName(customerName);
        notification.setMechanicName(mechanicName);
        notification.setServiceType(serviceType);
        notification.setStatus(BookingStatus.CANCELLED);
        notification.setTimestamp(LocalDateTime.now());
        return notification;
    }
}



