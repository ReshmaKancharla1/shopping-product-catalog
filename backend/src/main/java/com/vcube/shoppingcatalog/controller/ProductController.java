
package com.vcube.shoppingcatalog.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;

import com.vcube.shoppingcatalog.model.Product;
import com.vcube.shoppingcatalog.repo.ProductRepo;

@RestController
@RequestMapping("/product")
public class ProductController {

    @Autowired
    ProductRepo productRepo;

    @PostMapping("/create")
    public Product createProductInfo(@Valid @RequestBody Product p) {
        return productRepo.save(p);
    }

    @GetMapping("/getProducts")
    public List<Product> getAllProductInfo() {
        return productRepo.findAll();
    }

    @GetMapping("/getProduct/{id}")
    public Product getProductInfo(@PathVariable Integer id) {
        return productRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
    }

    @DeleteMapping("/delete/{id}")
    public String deleteProductInfo(@PathVariable Integer id) {
        if (!productRepo.existsById(id)) {
            throw new RuntimeException("Product not found with id: " + id);
        }

        productRepo.deleteById(id);
        return "Deleted Successfully";
    }

    @PutMapping("/update/{id}")
    public Product updateProductInfo(@Valid @RequestBody Product p,
                                     @PathVariable Integer id) {

        Product pfromdb = productRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));

        pfromdb.setName(p.getName());
        pfromdb.setPrice(p.getPrice());
        pfromdb.setCategory(p.getCategory());
        pfromdb.setSubCategory(p.getSubCategory());

        return productRepo.save(pfromdb);
    }
}
