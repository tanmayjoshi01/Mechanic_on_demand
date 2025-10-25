package com.mechanicondemand.service;

import com.mechanicondemand.dto.BookingResponse;
import com.mechanicondemand.dto.CreateBookingRequest;
import com.mechanicondemand.dto.UpdateBookingStatusRequest;
import com.mechanicondemand.entity.Booking;
import com.mechanicondemand.entity.User;
import com.mechanicondemand.enums.BookingStatus;
import com.mechanicondemand.repository.BookingRepository;
import com.mechanicondemand.repository.UserRepository;
import com.mechanicondemand.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class BookingService {
    
    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;
    
    public BookingResponse createBooking(CreateBookingRequest request) {
        User currentUser = getCurrentUser();
        if (currentUser == null || !currentUser.getRole().name().equals("CUSTOMER")) {
            throw new RuntimeException("Only customers can create bookings");
        }
        
        User mechanic = userRepository.findById(request.getMechanicId())
                .orElseThrow(() -> new RuntimeException("Mechanic not found"));
        
        if (!mechanic.getRole().name().equals("MECHANIC")) {
            throw new RuntimeException("Selected user is not a mechanic");
        }
        
        Booking booking = new Booking();
        booking.setCustomer(currentUser);
        booking.setMechanic(mechanic);
        booking.setServiceType(request.getServiceType());
        booking.setIssueDescription(request.getIssueDescription());
        booking.setScheduledDate(request.getScheduledDate());
        booking.setCustomerAddress(request.getCustomerAddress());
        booking.setCustomerPhone(request.getCustomerPhone());
        booking.setEstimatedDuration(request.getEstimatedDuration());
        booking.setStatus(BookingStatus.PENDING);
        
        Booking savedBooking = bookingRepository.save(booking);
        
        // Send real-time notification
        notificationService.handleBookingCreated(savedBooking);
        
        return convertToResponse(savedBooking);
    }
    
    public BookingResponse updateBookingStatus(Long bookingId, UpdateBookingStatusRequest request) {
        User currentUser = getCurrentUser();
        if (currentUser == null) {
            throw new RuntimeException("User not authenticated");
        }
        
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));
        
        // Check if user is authorized to update this booking
        if (!currentUser.equals(booking.getMechanic()) && !currentUser.equals(booking.getCustomer())) {
            throw new RuntimeException("Not authorized to update this booking");
        }
        
        // Store old status for notification
        BookingStatus oldStatus = booking.getStatus();
        
        // Validate status transitions
        validateStatusTransition(booking.getStatus(), request.getStatus(), currentUser);
        
        booking.setStatus(request.getStatus());
        if (request.getActualDuration() != null) {
            booking.setActualDuration(request.getActualDuration());
        }
        if (request.getTotalCost() != null) {
            booking.setTotalCost(request.getTotalCost());
        }
        
        Booking updatedBooking = bookingRepository.save(booking);
        
        // Send real-time notification
        notificationService.handleBookingUpdated(updatedBooking, oldStatus);
        
        return convertToResponse(updatedBooking);
    }
    
    public List<BookingResponse> getCustomerBookings() {
        User currentUser = getCurrentUser();
        if (currentUser == null || !currentUser.getRole().name().equals("CUSTOMER")) {
            throw new RuntimeException("Only customers can view their bookings");
        }
        
        List<Booking> bookings = bookingRepository.findByCustomerOrderByCreatedAtDesc(currentUser);
        return bookings.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    public List<BookingResponse> getMechanicBookings() {
        User currentUser = getCurrentUser();
        if (currentUser == null || !currentUser.getRole().name().equals("MECHANIC")) {
            throw new RuntimeException("Only mechanics can view their bookings");
        }
        
        List<Booking> bookings = bookingRepository.findByMechanicOrderByCreatedAtDesc(currentUser);
        return bookings.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    public List<BookingResponse> getPendingBookings() {
        User currentUser = getCurrentUser();
        if (currentUser == null || !currentUser.getRole().name().equals("MECHANIC")) {
            throw new RuntimeException("Only mechanics can view pending bookings");
        }
        
        List<Booking> bookings = bookingRepository.findPendingBookings();
        return bookings.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    public List<BookingResponse> getAllBookings() {
        User currentUser = getCurrentUser();
        if (currentUser == null || !currentUser.getRole().name().equals("ADMIN")) {
            throw new RuntimeException("Only admins can view all bookings");
        }
        
        List<Booking> bookings = bookingRepository.findAll();
        return bookings.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    public BookingResponse updateBookingStatus(Long bookingId, BookingStatus newStatus) {
        User currentUser = getCurrentUser();
        if (currentUser == null) {
            throw new RuntimeException("User not authenticated");
        }

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        // Only the assigned mechanic or admin can update status
        if (!currentUser.getRole().name().equals("ADMIN") && 
            (booking.getMechanic() == null || !booking.getMechanic().getId().equals(currentUser.getId()))) {
            throw new RuntimeException("Only the assigned mechanic can update booking status");
        }

        BookingStatus oldStatus = booking.getStatus();
        
        // Validate status transition
        validateStatusTransition(oldStatus, newStatus, currentUser);
        
        booking.setStatus(newStatus);
        booking.setUpdatedAt(LocalDateTime.now());
        bookingRepository.save(booking);

        // Send notification
        notificationService.handleBookingUpdated(booking, oldStatus);

        return convertToResponse(booking);
    }
    
    public BookingResponse cancelBooking(Long bookingId) {
        User currentUser = getCurrentUser();
        if (currentUser == null) {
            throw new RuntimeException("User not authenticated");
        }
        
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));
        
        // Only customer can cancel their booking
        if (!currentUser.equals(booking.getCustomer())) {
            throw new RuntimeException("Only the customer can cancel their booking");
        }
        
        if (booking.getStatus() == BookingStatus.COMPLETED) {
            throw new RuntimeException("Cannot cancel a completed booking");
        }
        
        booking.setStatus(BookingStatus.CANCELLED);
        Booking updatedBooking = bookingRepository.save(booking);
        
        // Send real-time notification
        notificationService.handleBookingCancelled(updatedBooking);
        
        return convertToResponse(updatedBooking);
    }
    
    private void validateStatusTransition(BookingStatus currentStatus, BookingStatus newStatus, User user) {
        String userRole = user.getRole().name();
        
        switch (currentStatus) {
            case PENDING:
                if (newStatus == BookingStatus.ACCEPTED && !userRole.equals("MECHANIC")) {
                    throw new RuntimeException("Only mechanics can accept bookings");
                }
                if (newStatus == BookingStatus.ON_THE_WAY && !userRole.equals("MECHANIC")) {
                    throw new RuntimeException("Only mechanics can update status to ON_THE_WAY");
                }
                if (newStatus == BookingStatus.COMPLETED && !userRole.equals("MECHANIC")) {
                    throw new RuntimeException("Only mechanics can complete bookings");
                }
                if (newStatus == BookingStatus.CANCELLED && !userRole.equals("CUSTOMER")) {
                    throw new RuntimeException("Only customers can cancel pending bookings");
                }
                break;
            case ACCEPTED:
                if (newStatus == BookingStatus.ON_THE_WAY && !userRole.equals("MECHANIC")) {
                    throw new RuntimeException("Only mechanics can update status to ON_THE_WAY");
                }
                if (newStatus == BookingStatus.COMPLETED && !userRole.equals("MECHANIC")) {
                    throw new RuntimeException("Only mechanics can complete bookings");
                }
                break;
            case ON_THE_WAY:
                if (newStatus == BookingStatus.COMPLETED && !userRole.equals("MECHANIC")) {
                    throw new RuntimeException("Only mechanics can complete bookings");
                }
                break;
            case COMPLETED:
            case CANCELLED:
                throw new RuntimeException("Cannot change status of completed or cancelled bookings");
        }
    }
    
    private BookingResponse convertToResponse(Booking booking) {
        BookingResponse response = new BookingResponse();
        response.setId(booking.getId());
        
        // Safely access customer information
        if (booking.getCustomer() != null) {
            response.setCustomerId(booking.getCustomer().getId());
            response.setCustomerName(booking.getCustomer().getName());
            response.setCustomerEmail(booking.getCustomer().getEmail());
        }
        
        // Safely access mechanic information
        if (booking.getMechanic() != null) {
            response.setMechanicId(booking.getMechanic().getId());
            response.setMechanicName(booking.getMechanic().getName());
            response.setMechanicEmail(booking.getMechanic().getEmail());
        }
        
        response.setServiceType(booking.getServiceType());
        response.setIssueDescription(booking.getIssueDescription());
        response.setScheduledDate(booking.getScheduledDate());
        response.setStatus(booking.getStatus());
        response.setCreatedAt(booking.getCreatedAt());
        response.setUpdatedAt(booking.getUpdatedAt());
        response.setCustomerAddress(booking.getCustomerAddress());
        response.setCustomerPhone(booking.getCustomerPhone());
        response.setEstimatedDuration(booking.getEstimatedDuration());
        response.setActualDuration(booking.getActualDuration());
        response.setTotalCost(booking.getTotalCost());
        return response;
    }
    
    private User getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.getPrincipal() != null) {
            String email = authentication.getName();
            return userRepository.findByEmail(email).orElse(null);
        }
        return null;
    }
}
