package com.ecommerce.shoe.dto.response;

import com.fasterxml.jackson.annotation.JsonPropertyOrder;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@JsonPropertyOrder({"id", "imageUrl", "primaryImage", "displayOrder"})
public class ProductImageResponse {
    private int id;
    private String imageUrl;
    private boolean primaryImage;
    private int displayOrder;
}
