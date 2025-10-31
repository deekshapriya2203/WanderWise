package com.tour.api.tourmanagement.Repository;

import com.tour.api.tourmanagement.Entity.Admin;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AdminRepo extends JpaRepository<Admin,String> {
}
