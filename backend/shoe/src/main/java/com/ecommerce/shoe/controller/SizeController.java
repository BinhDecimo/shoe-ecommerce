package com.ecommerce.shoe.controller;

import com.ecommerce.shoe.common.response.ApiResponse;
import com.ecommerce.shoe.dto.response.SizeResponse;
import com.ecommerce.shoe.service.SizeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/sizes")
public class SizeController {

    private final SizeService sizeService;

    public SizeController(SizeService sizeService) {
        this.sizeService = sizeService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<SizeResponse>>> getSizes() {
        List<SizeResponse> sizes = sizeService.getSizes();
        return ResponseEntity.ok(
                ApiResponse.success(sizes)
        );
    }
}
