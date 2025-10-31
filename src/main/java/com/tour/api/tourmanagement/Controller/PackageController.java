package com.tour.api.tourmanagement.Controller;


import com.tour.api.tourmanagement.Entity.Package;
import com.tour.api.tourmanagement.Repository.PackageRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin("*")
public class PackageController {
    @Autowired
    private PackageRepo packagerepo;

    @GetMapping("/getpackage")
    public List<Package> getPackage(){
        return this.packagerepo.findAll();
    }

    @GetMapping("/getpackageid/{id}")
    public Optional<Package> getbyidpackage(@PathVariable int id){
        return this.packagerepo.findById(id);
    }

    @GetMapping("/getbytype/{type}")
    public List<Package> getbytype(@PathVariable String type){return this.packagerepo.findByType(type);}
    @PutMapping("/putpackage")
    public Package putpackage(@RequestBody Package obj){
        return this.packagerepo.save(obj);
    }

    @PostMapping("/postpackage")
    public Package postmapping (@RequestBody Package obj){
        return this.packagerepo.save(obj);
    }

    @DeleteMapping("/deletepackage/{id}")
    public String DeletePackage(@PathVariable int id) {
        this.packagerepo.deleteById(id);
        return "deleted";
    }
    @GetMapping("/getbyid/{id}")
    public Optional<Package> getbyid(@PathVariable int id){
        return this.packagerepo.findById(id);
    }
}
