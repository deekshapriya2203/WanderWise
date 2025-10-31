package com.tour.api.tourmanagement.Repository;

import com.tour.api.tourmanagement.Entity.Feedback;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.Optional;

public interface FeedbackRepo extends JpaRepository<Feedback,Integer> {
    @Query("SELECT AVG(ratings) FROM Feedback WHERE packageId = :pid")
    Optional<Integer> findtheRating(int pid);
}
