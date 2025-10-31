package com.tour.api.tourmanagement.Repository;

import com.tour.api.tourmanagement.Entity.Bookings;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BookingsRepo extends JpaRepository<Bookings,Integer> {
}
