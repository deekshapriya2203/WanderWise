package com.tour.api.tourmanagement.Controller;

import com.tour.api.tourmanagement.Entity.City;
import com.tour.api.tourmanagement.Repository.CityRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")
public class CityController {
    @Autowired
    private CityRepo cityrepo;

    @GetMapping("/getcity")
    public List<City> getcity(){
        return this.cityrepo.findAll();
    }

    @PostMapping("/postcity")
    public City postcity(@RequestBody City obj){
        return this.cityrepo.save(obj);
    }

    @PutMapping("/putcity")
    public City putcity(@RequestBody City obj){
        return this.cityrepo.save(obj);
    }
}
