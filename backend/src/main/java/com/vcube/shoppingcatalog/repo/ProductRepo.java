package com.vcube.shoppingcatalog.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.vcube.shoppingcatalog.model.Product;

@Repository
public interface ProductRepo extends JpaRepository<Product, Integer>{

}
