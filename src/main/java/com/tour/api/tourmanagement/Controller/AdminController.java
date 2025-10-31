package com.tour.api.tourmanagement.Controller;

import com.tour.api.tourmanagement.Entity.Admin;
import com.tour.api.tourmanagement.LoginDTO.LoginDTO;
import com.tour.api.tourmanagement.Repository.AdminRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("*")
public class AdminController {
    @Autowired
    private AdminRepo adminrepo;

    @PutMapping("/putadmin")
    public Admin putadmin(@RequestBody Admin obj){
        return this.adminrepo.save(obj);
    }


}
