package com.tour.api.tourmanagement.Repository;

import com.tour.api.tourmanagement.Entity.Spots;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SpotsRepository extends JpaRepository<Spots,Integer> {

}
