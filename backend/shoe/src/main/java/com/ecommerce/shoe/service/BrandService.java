package com.ecommerce.shoe.service;

import com.ecommerce.shoe.dto.response.BrandResponse;
import com.ecommerce.shoe.mapper.BrandMapper;
import com.ecommerce.shoe.mapper.CategoryMapper;
import com.ecommerce.shoe.repository.BrandRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class BrandService {

    private final BrandRepository brandRepository;
    private final BrandMapper brandMapper;

    public BrandService(BrandRepository brandRepository, BrandMapper brandMapper) {
        this.brandRepository = brandRepository;
        this.brandMapper = brandMapper;
    }

    @Transactional(readOnly = true)
    public List<BrandResponse> getBrands() {
        return brandRepository
                .findAllByOrderByNameAsc()
                .stream()
                .map(brandMapper::toResponse)
                .toList();
    }


}
