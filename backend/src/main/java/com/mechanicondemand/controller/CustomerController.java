package com.mechanicondemand.controller;

import com.mechanicondemand.dto.BookingResponse;
import com.mechanicondemand.dto.CreateBookingRequest;
import com.mechanicondemand.entity.User;
import com.mechanicondemand.service.AuthService;
import com.mechanicondemand.service.BookingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/customers")
@RequiredArgsConstructor
@PreAuthorize("hasRole('CUSTOMER')")
public class CustomerController {
    
    private final AuthService authService;
    private final BookingService bookingService;
    
    @GetMapping("/profile")
    public ResponseEntity<?> getCustomerProfile() {
        User currentUser = authService.getCurrentUser();
        Map<String, Object> profile = new HashMap<>();
        profile.put("message", "Customer profile accessed successfully");
        profile.put("user", currentUser.getName());
        profile.put("role", currentUser.getRole());
        return ResponseEntity.ok(profile);
    }
    
    @GetMapping("/dashboard")
    public ResponseEntity<?> getCustomerDashboard() {
        Map<String, String> dashboard = new HashMap<>();
        dashboard.put("message", "Welcome to Customer Dashboard");
        dashboard.put("status", "success");
        return ResponseEntity.ok(dashboard);
    }
    
    // Booking endpoints
    @PostMapping("/bookings")
    public ResponseEntity<?> createBooking(@Valid @RequestBody CreateBookingRequest request) {
        try {
            BookingResponse booking = bookingService.createBooking(request);
            return ResponseEntity.ok(booking);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }
    
    @GetMapping("/bookings")
    public ResponseEntity<?> getCustomerBookings() {
        try {
            List<BookingResponse> bookings = bookingService.getCustomerBookings();
            return ResponseEntity.ok(bookings);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }
    
    @PutMapping("/bookings/{id}/cancel")
    public ResponseEntity<?> cancelBooking(@PathVariable Long id) {
        try {
            BookingResponse booking = bookingService.cancelBooking(id);
            return ResponseEntity.ok(booking);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }
}



