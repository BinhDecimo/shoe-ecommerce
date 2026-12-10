package com.ecommerce.shoe.service;

import com.ecommerce.shoe.dto.response.ProductResponse;
import com.ecommerce.shoe.entity.Product;
import com.ecommerce.shoe.entity.ProductStatus;
import com.ecommerce.shoe.mapper.ProductMapper;
import com.ecommerce.shoe.repository.ProductRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final ProductMapper productMapper;

    public ProductService(ProductRepository productRepository, ProductMapper productMapper) {
        this.productRepository = productRepository;
        this.productMapper = productMapper;
    }

    @Transactional(readOnly = true)
    public Page<ProductResponse> getProducts(Pageable pageable) {
        Page<Product> productPage = productRepository.findByStatusAndDeletedAtIsNull(ProductStatus.ACTIVE, pageable);
        return productPage.map(productMapper::toResponse);
    }
}
