package com.ecommerce.shoe.repository;

import com.ecommerce.shoe.entity.Product;
import com.ecommerce.shoe.entity.ProductStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Integer> {

    Page<Product> findByStatusAndDeletedAtIsNull(ProductStatus status, Pageable pageable);
}
