package com.tour.api.tourmanagement.Repository;


import com.tour.api.tourmanagement.Entity.Categories;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface CategoriesRepo  extends JpaRepository<Categories,Integer>{
    @Query("SELECT name from Categories")
    List<String> findtheCats();
}
