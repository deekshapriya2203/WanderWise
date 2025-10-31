package com.tour.api.tourmanagement.Controller;

import com.tour.api.tourmanagement.Entity.Cabs;
import com.tour.api.tourmanagement.Repository.CabsRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")
public class CabsController {
    @Autowired
    private CabsRepo cabsrepo;

    @GetMapping("/getcabsbyname/{name}")
    public Cabs getbyname(@PathVariable String name){return cabsrepo.findByName(name);}
    @GetMapping("/getcabs")
    public List<Cabs> Getcabs(){
        return this.cabsrepo.findAll();
    }
    @PostMapping("/postcabs")
    public Cabs postcabs(@RequestBody Cabs obj){
        return this.cabsrepo.save(obj);
    }
    @PutMapping("/putcabs")
    public Cabs putcabs(@RequestBody Cabs obj){
        return this.cabsrepo.save(obj);
    }
}
