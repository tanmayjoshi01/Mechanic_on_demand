package com.mechanicondemand.controller;

import com.mechanicondemand.dto.BookingResponse;
import com.mechanicondemand.dto.UpdateBookingStatusRequest;
import com.mechanicondemand.entity.User;
import com.mechanicondemand.repository.UserRepository;
import com.mechanicondemand.service.BookingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/mechanics")
@RequiredArgsConstructor
public class MechanicController {

    private final UserRepository userRepository;
    private final BookingService bookingService;

    @GetMapping
    public List<User> getAllMechanics() {
        return userRepository.findByRole(com.mechanicondemand.enums.Role.MECHANIC);
    }
    
    @GetMapping("/bookings")
    public ResponseEntity<?> getMechanicBookings() {
        try {
            List<BookingResponse> bookings = bookingService.getMechanicBookings();
            return ResponseEntity.ok(bookings);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @PutMapping("/bookings/{bookingId}/status")
    public ResponseEntity<?> updateBookingStatus(@PathVariable Long bookingId, @RequestBody UpdateBookingStatusRequest request) {
        try {
            BookingResponse updatedBooking = bookingService.updateBookingStatus(bookingId, request.getStatus());
            return ResponseEntity.ok(updatedBooking);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}