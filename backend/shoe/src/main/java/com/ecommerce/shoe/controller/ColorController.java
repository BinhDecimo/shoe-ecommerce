package com.ecommerce.shoe.controller;

import com.ecommerce.shoe.common.response.ApiResponse;
import com.ecommerce.shoe.dto.response.ColorResponse;
import com.ecommerce.shoe.service.ColorService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/colors")
public class ColorController {

    private final ColorService colorService;

    public ColorController(ColorService colorService) {
        this.colorService = colorService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<ColorResponse>>> getColors() {
        List<ColorResponse> colors = colorService.getColors();
        return ResponseEntity.ok(
                ApiResponse.success(colors)
        );
    }
}
