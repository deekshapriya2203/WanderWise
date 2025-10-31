package com.tour.api.tourmanagement.Controller;

import com.tour.api.tourmanagement.Entity.District;
import com.tour.api.tourmanagement.Repository.DistrictREpository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin("*")
@RestController
public class DistrictController {
    @Autowired
    private DistrictREpository distrinctrepo;


    @GetMapping("getdistrict")
    private ResponseEntity<?> getdistrict(){
        List<District > getres = distrinctrepo.findAll();
        return new  ResponseEntity<>(getres,HttpStatus.OK);
    }

    @GetMapping("getdists")
    private ResponseEntity<?> getdists(){
        List<String> rest = distrinctrepo.findnames();
        return new ResponseEntity<>(rest,HttpStatus.OK);
    }

    @PostMapping("postdistrict")
    private ResponseEntity<?> postdistrict(@RequestBody District obj){
        distrinctrepo.save(obj);
        return new ResponseEntity<>("posted" , HttpStatus.OK);
    }

    @PutMapping("putdistrict")
    private ResponseEntity<?> putdistrct(@RequestBody District obj){
        distrinctrepo.save(obj);
        return new ResponseEntity<>("posted" , HttpStatus.OK);
    }
}
