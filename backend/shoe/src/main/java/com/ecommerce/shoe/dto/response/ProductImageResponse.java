package com.ecommerce.shoe.dto.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
public class ProductImageResponse {
    private int id;
    private String imageUrl;
    private boolean primaryImage;
    private int displayOrder;
}