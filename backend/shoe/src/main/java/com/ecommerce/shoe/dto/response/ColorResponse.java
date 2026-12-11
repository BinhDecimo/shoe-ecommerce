package com.ecommerce.shoe.dto.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ColorResponse {
    private int id;
    private String name;
    private String hexCode;
}
