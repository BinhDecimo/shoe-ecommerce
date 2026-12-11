package com.ecommerce.shoe.mapper;

import com.ecommerce.shoe.dto.response.ColorResponse;
import com.ecommerce.shoe.entity.Color;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface ColorMapper {

    ColorResponse toResponse(Color color);
}
