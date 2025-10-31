package com.tour.api.tourmanagement.Controller;

import com.tour.api.tourmanagement.Entity.Customer;
import com.tour.api.tourmanagement.Repository.CustomerRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")
public class CustomerController {
    @Autowired
    private CustomerRepo customerrepo;

    @GetMapping("getcustomer")
    public List<Customer> getcustomer(){
        return this.customerrepo.findAll();
    }

    @PostMapping("/postcustomer")
    public Customer postcustomer(@RequestBody Customer obj){
        return this.customerrepo.save(obj);
    }

    @PutMapping("/putcustomer")
    public Customer putcustomer(@RequestBody Customer obj){
        return this.customerrepo.save(obj);
    }
}
