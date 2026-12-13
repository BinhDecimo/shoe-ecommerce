package com.ecommerce.shoe.dto.response;

import com.fasterxml.jackson.annotation.JsonPropertyOrder;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@JsonPropertyOrder({"id", "name", "hexCode"})
public class ColorResponse {
    private int id;
    private String name;
    private String hexCode;
}
