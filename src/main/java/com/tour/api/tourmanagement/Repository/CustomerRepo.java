package com.tour.api.tourmanagement.Repository;

import com.tour.api.tourmanagement.Entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CustomerRepo extends JpaRepository<Customer,String> {
}
