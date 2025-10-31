package com.tour.api.tourmanagement.Controller;

import com.tour.api.tourmanagement.Entity.Guide;
import com.tour.api.tourmanagement.Repository.GuideRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")
public class GuideController {
    @Autowired
    private GuideRepo guiderepo;

    @GetMapping("/getbynameguide/{name}")
    public Guide getbyname(@PathVariable String name){
        return guiderepo.findByName(name);
    }
    @GetMapping("/getguide")
    public List<Guide> getGuide(){
        return this.guiderepo.findAll();
    }

    @PostMapping("/postguide")
    public Guide postguide(@RequestBody Guide obj){
        return this.guiderepo.save(obj);
    }

    @PutMapping("/putguide")
    public Guide putguide(@RequestBody Guide obj){
        return this.guiderepo.save(obj);
    }
}

