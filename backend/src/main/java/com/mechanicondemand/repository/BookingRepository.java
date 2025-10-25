package com.mechanicondemand.repository;

import com.mechanicondemand.entity.Booking;
import com.mechanicondemand.entity.User;
import com.mechanicondemand.enums.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    
    // Find bookings by customer
    List<Booking> findByCustomerOrderByCreatedAtDesc(User customer);
    
    // Find bookings by mechanic
    List<Booking> findByMechanicOrderByCreatedAtDesc(User mechanic);
    
    // Find bookings by status
    List<Booking> findByStatusOrderByCreatedAtDesc(BookingStatus status);
    
    // Find bookings by customer and status
    List<Booking> findByCustomerAndStatusOrderByCreatedAtDesc(User customer, BookingStatus status);
    
    // Find bookings by mechanic and status
    List<Booking> findByMechanicAndStatusOrderByCreatedAtDesc(User mechanic, BookingStatus status);
    
    // Find pending bookings for mechanics
    @Query("SELECT b FROM Booking b WHERE b.status = 'PENDING' ORDER BY b.createdAt ASC")
    List<Booking> findPendingBookings();
    
    // Find bookings scheduled for a specific date range
    @Query("SELECT b FROM Booking b WHERE b.scheduledDate BETWEEN :startDate AND :endDate ORDER BY b.scheduledDate ASC")
    List<Booking> findBookingsByDateRange(@Param("startDate") LocalDateTime startDate, 
                                         @Param("endDate") LocalDateTime endDate);
    
    // Find active bookings (not completed or cancelled)
    @Query("SELECT b FROM Booking b WHERE b.status IN ('PENDING', 'ACCEPTED', 'ON_THE_WAY') ORDER BY b.scheduledDate ASC")
    List<Booking> findActiveBookings();
    
    // Count bookings by status
    long countByStatus(BookingStatus status);
    
    // Count bookings by customer
    long countByCustomer(User customer);
    
    // Count bookings by mechanic
    long countByMechanic(User mechanic);
}



