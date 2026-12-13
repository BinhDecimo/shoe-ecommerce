package com.ecommerce.shoe.controller;

import com.ecommerce.shoe.common.response.ApiResponse;
import com.ecommerce.shoe.dto.request.ProductFilter;
import com.ecommerce.shoe.dto.response.ProductDetailResponse;
import com.ecommerce.shoe.dto.response.ProductResponse;
import com.ecommerce.shoe.service.ProductService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<ProductResponse>>> getProducts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size,
            @ModelAttribute ProductFilter filter) {

        return ResponseEntity.ok(
                ApiResponse.fromPage(productService.getProducts(page, size, filter)));
    }

    @GetMapping("/{productId}")
    public ResponseEntity<ApiResponse<ProductDetailResponse>> getProductById(@PathVariable int productId) {
        return ResponseEntity.ok(
                ApiResponse.success(productService.getProductById(productId)));
    }
}