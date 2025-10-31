package com.tour.api.tourmanagement.Repository;

import com.tour.api.tourmanagement.Entity.Guide;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface GuideRepo extends JpaRepository<Guide,String> {
    @Query("SELECT g from  Guide g WHERE g.name=:name")
    Guide findByName(String name);
}
