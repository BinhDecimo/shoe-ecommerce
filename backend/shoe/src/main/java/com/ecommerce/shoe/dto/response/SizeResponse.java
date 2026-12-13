package com.ecommerce.shoe.dto.response;

import com.fasterxml.jackson.annotation.JsonPropertyOrder;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@JsonPropertyOrder({"id", "name", "displayOrder"})
public class SizeResponse {
    private Integer id;
    private String name;
    private Integer displayOrder;
}
