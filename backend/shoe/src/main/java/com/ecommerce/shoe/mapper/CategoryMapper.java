package com.ecommerce.shoe.mapper;

import com.ecommerce.shoe.dto.response.CategoryResponse;
import com.ecommerce.shoe.entity.Category;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface CategoryMapper {

    @Mapping(target = "parentId", source = "parent.id")
    CategoryResponse toResponse(Category category);
}
