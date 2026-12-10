package com.ecommerce.shoe.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
public class ProductResponse {
    private int id;
    private String name;
    private String slug;
    private BigDecimal basePrice;
    private String brandName;
    private String primaryImageUrl;
    private boolean available;
}
