package com.tour.api.tourmanagement.Controller;

import com.tour.api.tourmanagement.Entity.Feedback;
import com.tour.api.tourmanagement.Repository.FeedbackRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin("*")
public class FeedbackController {
    @Autowired
    public FeedbackRepo feedbackrepo;

    @GetMapping("/getfeedback")
    public List<Feedback> getfeedback(){
        return this.feedbackrepo.findAll();
    }

    @GetMapping("/getrating/{id}")
    public Optional<Integer> getrating(@PathVariable int id){
        return this.feedbackrepo.findtheRating(id);
    }

    @PostMapping("postfeedback")
    public Feedback postfeedback(@RequestBody Feedback obj){
        return this.feedbackrepo.save(obj);
    }
}
