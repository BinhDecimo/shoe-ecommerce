package com.ecommerce.shoe.service;

import com.ecommerce.shoe.dto.response.ColorResponse;
import com.ecommerce.shoe.mapper.ColorMapper;
import com.ecommerce.shoe.repository.ColorRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ColorService {

    private final ColorRepository colorRepository;
    private final ColorMapper colorMapper;

    public ColorService(ColorRepository colorRepository,ColorMapper colorMapper) {
        this.colorRepository = colorRepository;
        this.colorMapper = colorMapper;
    }

    @Transactional(readOnly = true)
    public List<ColorResponse> getColors() {
        return colorRepository
                .findAllByOrderByNameAsc()
                .stream()
                .map(colorMapper::toResponse)
                .toList();
    }
}
