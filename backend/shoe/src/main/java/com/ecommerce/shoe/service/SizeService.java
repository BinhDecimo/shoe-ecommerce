package com.ecommerce.shoe.service;

import com.ecommerce.shoe.dto.response.SizeResponse;
import com.ecommerce.shoe.mapper.SizeMapper;
import com.ecommerce.shoe.repository.SizeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class SizeService {

    private final SizeRepository sizeRepository;
    private final SizeMapper sizeMapper;

    public SizeService(SizeRepository sizeRepository, SizeMapper sizeMapper) {
        this.sizeRepository = sizeRepository;
        this.sizeMapper = sizeMapper;
    }

    @Transactional(readOnly = true)
    public List<SizeResponse> getSizes() {
        return sizeRepository
                .findAllByOrderByDisplayOrderAscNameAsc()
                .stream()
                .map(sizeMapper::toResponse)
                .toList();
    }

}
