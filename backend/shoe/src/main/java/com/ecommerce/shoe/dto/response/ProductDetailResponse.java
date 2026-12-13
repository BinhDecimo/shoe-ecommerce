package com.ecommerce.shoe.dto.response;

import com.fasterxml.jackson.annotation.JsonPropertyOrder;
import lombok.*;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@JsonPropertyOrder({"id", "name", "description", "basePrice", "available", "brand", "category", "images", "variants"})
public class ProductDetailResponse {
    private int id;
    private String name;
    private String description;
    private BigDecimal basePrice;
    private boolean available;
    private BrandResponse brand;
    private CategoryResponse category;
    private List<ProductImageResponse> images = new ArrayList<>();
    private List<ProductVariantDetailResponse> variants = new ArrayList<>();
}
