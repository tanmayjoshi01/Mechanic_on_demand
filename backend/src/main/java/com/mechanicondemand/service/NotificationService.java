package com.mechanicondemand.service;

import com.mechanicondemand.dto.NotificationMessage;
import com.mechanicondemand.entity.Booking;
import com.mechanicondemand.enums.BookingStatus;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class NotificationService {
    
    private final SimpMessagingTemplate messagingTemplate;
    
    /**
     * Send notification to specific mechanic
     */
    public void notifyMechanic(Long mechanicId, NotificationMessage notification) {
        String destination = "/topic/notifications/mechanic/" + mechanicId;
        messagingTemplate.convertAndSend(destination, notification);
        log.info("Notification sent to mechanic {}: {}", mechanicId, notification.getTitle());
    }
    
    /**
     * Send notification to specific customer
     */
    public void notifyCustomer(Long customerId, NotificationMessage notification) {
        String destination = "/topic/notifications/customer/" + customerId;
        messagingTemplate.convertAndSend(destination, notification);
        log.info("Notification sent to customer {}: {}", customerId, notification.getTitle());
    }
    
    /**
     * Send notification to both customer and mechanic
     */
    public void notifyBoth(Booking booking, NotificationMessage notification) {
        if (booking.getMechanic() != null) {
            notifyMechanic(booking.getMechanic().getId(), notification);
        }
        if (booking.getCustomer() != null) {
            notifyCustomer(booking.getCustomer().getId(), notification);
        }
    }
    
    /**
     * Handle booking created event
     */
    public void handleBookingCreated(Booking booking) {
        // Safely access customer and mechanic information
        String customerName = booking.getCustomer() != null ? booking.getCustomer().getName() : "Unknown Customer";
        String mechanicName = booking.getMechanic() != null ? booking.getMechanic().getName() : "Unknown Mechanic";
        Long customerId = booking.getCustomer() != null ? booking.getCustomer().getId() : null;
        Long mechanicId = booking.getMechanic() != null ? booking.getMechanic().getId() : null;
        
        NotificationMessage notification = NotificationMessage.bookingCreated(
            booking.getId(),
            customerName,
            mechanicName,
            booking.getServiceType()
        );
        
        // Set customer and mechanic IDs
        notification.setCustomerId(customerId);
        notification.setMechanicId(mechanicId);
        
        // Notify mechanic about new booking
        if (mechanicId != null) {
            notifyMechanic(mechanicId, notification);
        }
        
        // Notify customer about booking confirmation
        notification.setTitle("Booking Confirmed");
        notification.setMessage(String.format("Your booking for %s has been confirmed and sent to %s", 
            booking.getServiceType(), mechanicName));
        if (customerId != null) {
            notifyCustomer(customerId, notification);
        }
    }
    
    /**
     * Handle booking status updated event
     */
    public void handleBookingUpdated(Booking booking, BookingStatus oldStatus) {
        // Safely access customer and mechanic information
        String customerName = booking.getCustomer() != null ? booking.getCustomer().getName() : "Unknown Customer";
        String mechanicName = booking.getMechanic() != null ? booking.getMechanic().getName() : "Unknown Mechanic";
        Long customerId = booking.getCustomer() != null ? booking.getCustomer().getId() : null;
        Long mechanicId = booking.getMechanic() != null ? booking.getMechanic().getId() : null;
        
        NotificationMessage notification = NotificationMessage.bookingUpdated(
            booking.getId(),
            customerName,
            mechanicName,
            booking.getServiceType(),
            booking.getStatus()
        );
        
        // Set customer and mechanic IDs
        notification.setCustomerId(customerId);
        notification.setMechanicId(mechanicId);
        
        // Notify both parties
        notifyBoth(booking, notification);
    }
    
    /**
     * Handle booking cancelled event
     */
    public void handleBookingCancelled(Booking booking) {
        // Safely access customer and mechanic information
        String customerName = booking.getCustomer() != null ? booking.getCustomer().getName() : "Unknown Customer";
        String mechanicName = booking.getMechanic() != null ? booking.getMechanic().getName() : "Unknown Mechanic";
        Long customerId = booking.getCustomer() != null ? booking.getCustomer().getId() : null;
        Long mechanicId = booking.getMechanic() != null ? booking.getMechanic().getId() : null;
        
        NotificationMessage notification = NotificationMessage.bookingCancelled(
            booking.getId(),
            customerName,
            mechanicName,
            booking.getServiceType()
        );
        
        // Set customer and mechanic IDs
        notification.setCustomerId(customerId);
        notification.setMechanicId(mechanicId);
        
        // Notify both parties
        notifyBoth(booking, notification);
    }
}



