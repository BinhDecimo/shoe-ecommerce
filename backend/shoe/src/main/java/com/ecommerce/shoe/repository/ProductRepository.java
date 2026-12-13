package com.ecommerce.shoe.repository;

import com.ecommerce.shoe.entity.Product;
import com.ecommerce.shoe.entity.ProductStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.util.Optional;

public interface ProductRepository extends JpaRepository<Product, Integer>, JpaSpecificationExecutor<Product> {

    Optional<Product> findByIdAndStatusAndDeletedAtIsNull(int id, ProductStatus status);
}
