package com.ecommerce.shoe.service;

import com.ecommerce.shoe.common.exception.ProductNotFoundException;
import com.ecommerce.shoe.dto.request.ProductFilter;
import com.ecommerce.shoe.dto.response.ProductDetailResponse;
import com.ecommerce.shoe.dto.response.ProductResponse;
import com.ecommerce.shoe.entity.Product;
import com.ecommerce.shoe.entity.ProductStatus;
import com.ecommerce.shoe.mapper.ProductMapper;
import com.ecommerce.shoe.repository.ProductRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ProductServiceTest {

    @Mock
    private ProductRepository productRepository;

    @Mock
    private ProductMapper productMapper;

    @InjectMocks
    private ProductService productService;

    @Test
    void getProductById_returnsMappedProduct() {
        Product product = new Product();
        product.setId(2);

        ProductDetailResponse response = new ProductDetailResponse();
        response.setId(2);
        response.setName("Nike Phantom");

        when(productRepository.findByIdAndStatusAndDeletedAtIsNull(
                2,
                ProductStatus.ACTIVE
        )).thenReturn(Optional.of(product));
        when(productMapper.toDetailResponse(product)).thenReturn(response);

        ProductDetailResponse result = productService.getProductById(2);

        assertSame(response, result);
        verify(productRepository).findByIdAndStatusAndDeletedAtIsNull(
                2,
                ProductStatus.ACTIVE
        );
        verify(productMapper).toDetailResponse(product);
    }

    @Test
    void getProductById_throwsWhenProductIsNotAvailable() {
        when(productRepository.findByIdAndStatusAndDeletedAtIsNull(
                999,
                ProductStatus.ACTIVE
        )).thenReturn(Optional.empty());

        assertThrows(
                ProductNotFoundException.class,
                () -> productService.getProductById(999)
        );

        verifyNoInteractions(productMapper);
    }

    @Test
    void getProducts_returnsPagedMappedProducts() {
        Product product = new Product();
        ProductResponse response = new ProductResponse();
        response.setId(2);
        response.setName("Nike Phantom");

        when(productRepository.findAll(
                anySpecification(),
                any(Pageable.class)
        )).thenReturn(new PageImpl<>(List.of(product)));
        when(productMapper.toResponse(product)).thenReturn(response);

        Page<ProductResponse> result =
                productService.getProducts(0, 12, new ProductFilter());

        assertEquals(1, result.getTotalElements());
        assertSame(response, result.getContent().get(0));

        ArgumentCaptor<Pageable> pageableCaptor =
                ArgumentCaptor.forClass(Pageable.class);
        verify(productRepository).findAll(
                anySpecification(),
                pageableCaptor.capture()
        );

        assertEquals(0, pageableCaptor.getValue().getPageNumber());
        assertEquals(12, pageableCaptor.getValue().getPageSize());
    }

    @Test
    void getProducts_rejectsInvalidPriceRange() {
        ProductFilter filter = new ProductFilter();
        filter.setMinPrice(new BigDecimal("3000000.00"));
        filter.setMaxPrice(new BigDecimal("2000000.00"));

        assertThrows(
                IllegalArgumentException.class,
                () -> productService.getProducts(0, 12, filter)
        );

        verifyNoInteractions(productRepository, productMapper);
    }

    @SuppressWarnings("unchecked")
    private Specification<Product> anySpecification() {
        return any(Specification.class);
    }
}
