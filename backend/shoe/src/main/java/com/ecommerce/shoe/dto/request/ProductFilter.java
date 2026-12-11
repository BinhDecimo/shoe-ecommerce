package com.ecommerce.shoe.dto.request;

import lombok.*;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
public class ProductFilter {
    private String keyword;
    private Integer categoryId;
    private Integer brandId;
    private BigDecimal minPrice;
    private BigDecimal maxPrice;
    private List<Integer> sizeIds = new ArrayList<>();
    private List<Integer> colorIds = new ArrayList<>();
    private Boolean inStock;
    private String sort = "newest";
}
