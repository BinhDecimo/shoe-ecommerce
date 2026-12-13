package com.ecommerce.shoe.dto.response;

import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
public class ProductVariantDetailResponse {
    private int id;
    private String sku;
    private BigDecimal price;
    private SizeResponse size;
    private ColorResponse color;
    private int availableQuantity;
    private boolean available;
}