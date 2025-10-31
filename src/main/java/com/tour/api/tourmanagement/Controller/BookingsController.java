package com.tour.api.tourmanagement.Controller;

import com.tour.api.tourmanagement.Entity.Bookings;
import com.tour.api.tourmanagement.Repository.BookingsRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")
public class BookingsController {
    @Autowired
    private BookingsRepo bookingsrepo;

    @GetMapping("/getBookings")
    public List<Bookings> getbookings(){
        return this.bookingsrepo.findAll();
    }

    @PostMapping("/postbookings")
    public Bookings postbookings(@RequestBody Bookings obj){
        return this.bookingsrepo.save(obj);
    }

    @PutMapping ("/putbookings")
    public Bookings putbookings(@RequestBody Bookings obj){
        return this.bookingsrepo.save(obj);
    }
}
