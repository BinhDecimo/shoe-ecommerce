package com.ecommerce.shoe.mapper;

import com.ecommerce.shoe.dto.response.ProductResponse;
import com.ecommerce.shoe.entity.Inventory;
import com.ecommerce.shoe.entity.Product;
import com.ecommerce.shoe.entity.ProductImage;
import com.ecommerce.shoe.entity.ProductVariant;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.Comparator;
import java.util.List;
import java.util.Objects;

@Mapper(componentModel = "spring")
public interface ProductMapper {

    @Mapping(target = "brandName", source = "brand.name")
    @Mapping(target = "primaryImageUrl", source = "images")
    @Mapping(target = "available", source = "variants")
    ProductResponse toResponse(Product product);

    default String mapPrimaryImageUrl(List<ProductImage> images) {
        if (images == null || images.isEmpty()) {
            return null;
        }

        return images.stream()
                .filter(ProductImage::isPrimaryImage)
                .findFirst()
                .map(ProductImage::getImageUrl)
                .orElseGet(() ->
                        images.stream()
                                .min(Comparator.comparingInt(ProductImage::getDisplayOrder))
                                .map(ProductImage::getImageUrl)
                                .orElse(null)
                );
    }

    default boolean mapAvailable(List<ProductVariant> variants) {
        if (variants == null || variants.isEmpty()) {
            return false;
        }

        return variants.stream()
                .filter(ProductVariant::isActive)
                .map(ProductVariant::getInventory)
                .filter(Objects::nonNull)
                .anyMatch(this::hasAvailableQuantity);
    }

    default boolean hasAvailableQuantity(Inventory inventory) {
        return inventory.getQuantityOnHand()
                - inventory.getQuantityReserved() > 0;
    }
}