package com.ecommerce.shoe.repository;

import com.ecommerce.shoe.entity.Brand;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BrandRepository extends JpaRepository<Brand, Integer> {

    List<Brand> findAllByOrderByNameAsc();
}
