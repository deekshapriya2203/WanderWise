package com.tour.api.tourmanagement.Repository;

import com.tour.api.tourmanagement.Entity.Cabs;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface CabsRepo extends JpaRepository<Cabs, String> {
    @Query("SELECT q FROM Cabs q WHERE q.name = :name")
    Cabs findByName(String name);
}

