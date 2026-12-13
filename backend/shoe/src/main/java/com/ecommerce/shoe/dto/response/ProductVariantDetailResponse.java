package com.ecommerce.shoe.dto.response;

import com.fasterxml.jackson.annotation.JsonPropertyOrder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@JsonPropertyOrder({"id", "sku", "price", "size", "color", "availableQuantity", "available"})
public class ProductVariantDetailResponse {
    private int id;
    private String sku;
    private BigDecimal price;
    private SizeResponse size;
    private ColorResponse color;
    private int availableQuantity;
    private boolean available;
}
