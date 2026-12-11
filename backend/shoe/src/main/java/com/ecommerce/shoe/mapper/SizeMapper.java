package com.ecommerce.shoe.mapper;

import com.ecommerce.shoe.dto.response.SizeResponse;
import com.ecommerce.shoe.entity.Size;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface SizeMapper {

    SizeResponse toResponse(Size size);
}
