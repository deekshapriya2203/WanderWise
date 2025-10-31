package com.tour.api.tourmanagement.Repository;

import com.tour.api.tourmanagement.Entity.Package;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface PackageRepo extends JpaRepository<Package, Integer> {
    @Query("SELECT p FROM Package p WHERE p.type = :type")
    List<Package> findByType(@Param("type") String type);

}

