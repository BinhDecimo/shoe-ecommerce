package com.ecommerce.shoe.specification;

import com.ecommerce.shoe.entity.Inventory;
import com.ecommerce.shoe.entity.Product;
import com.ecommerce.shoe.entity.ProductStatus;
import com.ecommerce.shoe.entity.ProductVariant;
import jakarta.persistence.criteria.Join;
import jakarta.persistence.criteria.JoinType;
import org.springframework.data.jpa.domain.Specification;

import java.math.BigDecimal;
import java.util.List;
import java.util.Locale;

public final class ProductSpecification {

    private ProductSpecification() {
    }

    public static Specification<Product> isPubliclyVisible() {
        return (root, query, criteriaBuilder) ->
                criteriaBuilder.and(
                        criteriaBuilder.equal(
                                root.get("status"),
                                ProductStatus.ACTIVE
                        ),
                        criteriaBuilder.isNull(
                                root.get("deletedAt")
                        )
                );
    }

    public static Specification<Product> hasNameContaining(String keyword) {
        if (keyword == null || keyword.isBlank()) return null;

        String pattern = "%" + keyword.trim().toLowerCase(Locale.ROOT) + "%";

        return (root, query, criteriaBuilder) ->
                criteriaBuilder.like(
                        criteriaBuilder.lower(root.get("name")),
                        pattern
                );
    }

    public static Specification<Product> hasCategoryId(Integer categoryId) {
        if (categoryId == null) return null;

        return (root, query, criteriaBuilder) ->
                criteriaBuilder.equal(
                        root.get("category").get("id"),
                        categoryId
                );
    }

    public static Specification<Product> hasBrandId(Integer brandId) {
        if (brandId == null) return null;

        return (root, query, criteriaBuilder) ->
                criteriaBuilder.equal(
                        root.get("brand").get("id"),
                        brandId
                );
    }

    public static Specification<Product> hasMinimumPrice(BigDecimal minPrice) {
        if (minPrice == null) return null;

        return (root, query, criteriaBuilder) ->
                criteriaBuilder.greaterThanOrEqualTo(
                        root.get("basePrice"),
                        minPrice
                );
    }

    public static Specification<Product> hasMaximumPrice(BigDecimal maxPrice) {
        if (maxPrice == null) return null;

        return (root, query, criteriaBuilder) ->
                criteriaBuilder.lessThanOrEqualTo(
                        root.get("basePrice"),
                        maxPrice
                );
    }

    public static Specification<Product> hasAnySizeId(List<Integer> sizeIds) {
        if (sizeIds == null || sizeIds.isEmpty()) return null;

        return (root, query, criteriaBuilder) -> {
            query.distinct(true);

            Join<Product, ProductVariant> variantJoin = root.join("variants", JoinType.INNER);

            return criteriaBuilder.and(
                    criteriaBuilder.equal(
                            variantJoin.get("active"),
                            true
                    ),
                    variantJoin.get("size").get("id").in(sizeIds)
            );
        };
    }

    public static Specification<Product> hasAnyColorId(List<Integer> colorIds) {
        if (colorIds == null || colorIds.isEmpty()) return null;

        return (root, query, criteriaBuilder) -> {
            query.distinct(true);

            Join<Product, ProductVariant> variantJoin = root.join("variants", JoinType.INNER);

            return criteriaBuilder.and(
                    criteriaBuilder.equal(
                            variantJoin.get("active"),
                            true
                    ),
                    variantJoin.get("color").get("id").in(colorIds)
            );
        };
    }

    public static Specification<Product> hasAvailableInventory() {
        return (root, query, criteriaBuilder) -> {
            query.distinct(true);

            Join<Product, ProductVariant> variantJoin = root.join("variants", JoinType.INNER);

            Join<ProductVariant, Inventory> inventoryJoin = variantJoin.join("inventory", JoinType.INNER);

            return criteriaBuilder.and(
                    criteriaBuilder.equal(
                            variantJoin.get("active"),
                            true
                    ),
                    criteriaBuilder.gt(
                            criteriaBuilder.diff(
                                    inventoryJoin
                                            .<Integer>get("quantityOnHand"),
                                    inventoryJoin
                                            .<Integer>get("quantityReserved")
                            ),
                            0
                    )
            );
        };
    }
}