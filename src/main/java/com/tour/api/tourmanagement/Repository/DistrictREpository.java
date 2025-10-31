package com.tour.api.tourmanagement.Repository;

import com.tour.api.tourmanagement.Entity.District;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface DistrictREpository extends JpaRepository<District,Integer> {
    @Query("SELECT name FROM District")
    List<String> findnames();
}
