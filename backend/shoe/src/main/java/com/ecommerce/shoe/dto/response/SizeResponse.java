package com.ecommerce.shoe.dto.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SizeResponse {
    private Integer id;
    private String name;
    private Integer displayOrder;
}