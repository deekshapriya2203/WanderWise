package com.tour.api.tourmanagement.Controller;

import com.tour.api.tourmanagement.Entity.Spots;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.tour.api.tourmanagement.Repository.SpotsRepository;
import java.util.List;

@RestController
@CrossOrigin("*")
public class SpotsController {
    @Autowired

    private SpotsRepository spotsrepo;

    @GetMapping("getspots")
    public ResponseEntity<?> getspots(){
        List<Spots> res = spotsrepo.findAll();
        return new  ResponseEntity<>(res, HttpStatus.OK);
    }

    @PostMapping("postspots")
    public ResponseEntity<?> postspots(@RequestBody Spots obj){
        Spots res = spotsrepo.save(obj);
        return new ResponseEntity<>(res,HttpStatus.OK);
    }

    @PutMapping("putspots")
    public ResponseEntity<?> putspots(@RequestBody  Spots obj){
        Spots res = spotsrepo.save(obj);
        return new ResponseEntity<>(res,HttpStatus.OK);
    }
}
