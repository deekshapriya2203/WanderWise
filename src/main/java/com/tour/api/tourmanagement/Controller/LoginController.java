package com.tour.api.tourmanagement.Controller;

import com.tour.api.tourmanagement.Entity.Admin;
import com.tour.api.tourmanagement.LoginDTO.LoginDTO;
import com.tour.api.tourmanagement.Repository.AdminRepo;
import com.tour.api.tourmanagement.Repository.CabsRepo;
import com.tour.api.tourmanagement.Repository.CustomerRepo;
import com.tour.api.tourmanagement.Repository.GuideRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin("*")
public class LoginController {
    @Autowired
    private AdminRepo adminrepo;
    @Autowired
    private CustomerRepo customerrepo;
    @Autowired
    private GuideRepo guiderepo;
    @Autowired
    private CabsRepo cabsrepo;

    @PostMapping("/login")
    public ResponseEntity<?> Login(@RequestBody LoginDTO obj) {
        if (obj.getRole().equals("Admin")) {
            var user = adminrepo.findById(obj.getEmail()).orElseThrow(() -> new RuntimeException("admin not found"));
            if (user.getPassword().equals(obj.getPassword())) {
                return new ResponseEntity<>(user, HttpStatus.OK);
            } else {
                throw new RuntimeException("invalid password");
            }
        } else if (obj.getRole().equals("Customer")) {
            var user = customerrepo.findById(obj.getEmail()).orElseThrow(() -> new RuntimeException("customer not found"));
            if (user.getPassword().equals(obj.getPassword())) {
                return new ResponseEntity<>(user, HttpStatus.OK);
            } else {
                throw new RuntimeException("invalid password");
            }
        }else if (obj.getRole().equals("Guide")) {
            var user = guiderepo.findById(obj.getEmail()).orElseThrow(() -> new RuntimeException("doctor not found"));
            if (user.getPassword().equals(obj.getPassword())) {
                return new ResponseEntity<>(user, HttpStatus.OK);
            } else {
                throw new RuntimeException("invalid password");
            }
        } else {
            var user = cabsrepo.findById(obj.getEmail()).orElseThrow(() -> new RuntimeException("cabs not found"));
            if (user.getPassword().equals(obj.getPassword())) {
                return new ResponseEntity<>(user,HttpStatus.OK);
            } else {
                throw new RuntimeException("invalid password");
            }
        }
    }}


