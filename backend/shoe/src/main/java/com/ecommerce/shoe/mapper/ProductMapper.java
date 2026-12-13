package com.ecommerce.shoe.mapper;

import com.ecommerce.shoe.dto.response.ProductDetailResponse;
import com.ecommerce.shoe.dto.response.ProductImageResponse;
import com.ecommerce.shoe.dto.response.ProductResponse;
import com.ecommerce.shoe.dto.response.ProductVariantDetailResponse;
import com.ecommerce.shoe.entity.Inventory;
import com.ecommerce.shoe.entity.Product;
import com.ecommerce.shoe.entity.ProductImage;
import com.ecommerce.shoe.entity.ProductVariant;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.math.BigDecimal;
import java.util.Comparator;
import java.util.List;
import java.util.Objects;

@Mapper(componentModel = "spring")
public interface ProductMapper {

    @Mapping(target = "brandName", source = "brand.name")
    @Mapping(target = "primaryImageUrl", source = "images")
    @Mapping(target = "available", source = "variants")
    ProductResponse toResponse(Product product);

    @Mapping(target = "available", source = "variants")
    @Mapping(target = "category.parentId", source = "category.parent.id")
    ProductDetailResponse toDetailResponse(Product product);

    ProductImageResponse toImageResponse(ProductImage image);

    @Mapping(target = "price", expression = "java(resolvePrice(variant))")
    @Mapping(target = "availableQuantity", expression = "java(resolveAvailableQuantity(variant))")
    @Mapping(target = "available", expression = "java(isVariantAvailable(variant))")
    ProductVariantDetailResponse toVariantDetailResponse(ProductVariant variant);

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

    default BigDecimal resolvePrice(ProductVariant variant) {
        if (variant.getPriceOverride() != null) {
            return variant.getPriceOverride();
        }
        return variant.getProduct().getBasePrice();
    }

    default int resolveAvailableQuantity(ProductVariant variant) {
        if (!variant.isActive()) return 0;

        Inventory inventory = variant.getInventory();

        if (inventory == null) return 0;

        int availableQuantity = inventory.getQuantityOnHand() - inventory.getQuantityReserved();

        return Math.max(availableQuantity, 0);
    }

    default boolean isVariantAvailable(ProductVariant variant) {
        return resolveAvailableQuantity(variant) > 0;
    }

    default boolean hasAvailableQuantity(Inventory inventory) {
        return inventory.getQuantityOnHand() - inventory.getQuantityReserved() > 0;
    }
}