package com.ecommerce.shoe.service;

import com.ecommerce.shoe.dto.request.ProductFilter;
import com.ecommerce.shoe.dto.response.ProductResponse;
import com.ecommerce.shoe.entity.Product;
import com.ecommerce.shoe.mapper.ProductMapper;
import com.ecommerce.shoe.repository.ProductRepository;
import com.ecommerce.shoe.specification.ProductSpecification;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final ProductMapper productMapper;

    public ProductService(
            ProductRepository productRepository,
            ProductMapper productMapper
    ) {
        this.productRepository = productRepository;
        this.productMapper = productMapper;
    }

    @Transactional(readOnly = true)
    public Page<ProductResponse> getProducts(
            int page,
            int size,
            ProductFilter filter
    ) {
        if (filter == null) {
            filter = new ProductFilter();
        }

        validatePriceRange(
                filter.getMinPrice(),
                filter.getMaxPrice()
        );

        Pageable pageable = PageRequest.of(
                page,
                size,
                resolveSort(filter.getSort())
        );

        Specification<Product> specification =
                buildProductSpecification(filter);

        Page<Product> productPage = productRepository.findAll(
                specification,
                pageable
        );

        return productPage.map(productMapper::toResponse);
    }

    private Specification<Product> buildProductSpecification(
            ProductFilter filter
    ) {
        Specification<Product> specification =
                ProductSpecification.isPubliclyVisible();

        specification = addIfPresent(
                specification,
                ProductSpecification.hasNameContaining(
                        filter.getKeyword()
                )
        );

        specification = addIfPresent(
                specification,
                ProductSpecification.hasCategoryId(
                        filter.getCategoryId()
                )
        );

        specification = addIfPresent(
                specification,
                ProductSpecification.hasBrandId(
                        filter.getBrandId()
                )
        );

        specification = addIfPresent(
                specification,
                ProductSpecification.hasMinimumPrice(
                        filter.getMinPrice()
                )
        );

        specification = addIfPresent(
                specification,
                ProductSpecification.hasMaximumPrice(
                        filter.getMaxPrice()
                )
        );

        specification = addIfPresent(
                specification,
                ProductSpecification.hasAnySizeId(
                        filter.getSizeIds()
                )
        );

        specification = addIfPresent(
                specification,
                ProductSpecification.hasAnyColorId(
                        filter.getColorIds()
                )
        );

        specification = addIfPresent(
                specification,
                Boolean.TRUE.equals(filter.getInStock())
                        ? ProductSpecification.hasAvailableInventory()
                        : null
        );

        return specification;
    }

    private Specification<Product> addIfPresent(
            Specification<Product> current,
            Specification<Product> additional
    ) {
        if (additional == null) {
            return current;
        }

        return current.and(additional);
    }

    private void validatePriceRange(
            BigDecimal minPrice,
            BigDecimal maxPrice
    ) {
        if (minPrice != null
                && maxPrice != null
                && minPrice.compareTo(maxPrice) > 0) {
            throw new IllegalArgumentException(
                    "minPrice must not be greater than maxPrice."
            );
        }
    }

    private Sort resolveSort(String sort) {
        String effectiveSort =
                sort == null || sort.isBlank()
                        ? "newest"
                        : sort;

        return switch (effectiveSort) {
            case "newest" ->
                    Sort.by(
                            Sort.Direction.DESC,
                            "createdAt"
                    ).and(
                            Sort.by(
                                    Sort.Direction.DESC,
                                    "id"
                            )
                    );

            case "price_asc" ->
                    Sort.by(
                            Sort.Direction.ASC,
                            "basePrice"
                    ).and(
                            Sort.by(
                                    Sort.Direction.ASC,
                                    "id"
                            )
                    );

            case "price_desc" ->
                    Sort.by(
                            Sort.Direction.DESC,
                            "basePrice"
                    ).and(
                            Sort.by(
                                    Sort.Direction.ASC,
                                    "id"
                            )
                    );

            case "name" ->
                    Sort.by(
                            Sort.Direction.ASC,
                            "name"
                    ).and(
                            Sort.by(
                                    Sort.Direction.ASC,
                                    "id"
                            )
                    );

            default -> throw new IllegalArgumentException(
                    "Unsupported sort option: " + effectiveSort
            );
        };
    }
}
