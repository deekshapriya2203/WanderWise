package com.tour.api.tourmanagement.Repository;

import com.tour.api.tourmanagement.Entity.City;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CityRepo extends JpaRepository<City,Integer>{
}
