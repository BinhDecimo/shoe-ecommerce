package com.ecommerce.shoe.mapper;

import com.ecommerce.shoe.dto.response.BrandResponse;
import com.ecommerce.shoe.entity.Brand;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface BrandMapper {

    BrandResponse toResponse(Brand brand);
}
