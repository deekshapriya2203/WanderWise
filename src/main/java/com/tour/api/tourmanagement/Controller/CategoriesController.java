package com.tour.api.tourmanagement.Controller;

import com.tour.api.tourmanagement.Entity.Categories;
import com.tour.api.tourmanagement.Repository.CategoriesRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")
public class CategoriesController {
    @Autowired
    private CategoriesRepo categoriesrepo;

    @GetMapping("getcategories")
    private List<Categories> getcategories(){
        return this.categoriesrepo.findAll();
    }

    @GetMapping("getcats")
    private List<String> getcats(){
        return this.categoriesrepo.findtheCats();
    }
    @PostMapping("postcategories")
    private Categories postcategories(@RequestBody Categories pbj){
        return this.categoriesrepo.save(pbj);
    }

    @PutMapping("putcategories")
    private Categories putcategories(@RequestBody Categories obj){
        return this.categoriesrepo.save(obj);
    }
}
