package com.ecommerce.shoe.common.response;

import com.fasterxml.jackson.annotation.JsonPropertyOrder;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.data.domain.Page;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@JsonPropertyOrder({"data", "meta", "error"})
public class ApiResponse<T> {

    private T data;

    private PageMeta meta;

    private ApiError error;

    public static <T> ApiResponse<T> success(T data, PageMeta meta) {
        return new ApiResponse<>(data, meta, null);
    }

    public static <T> ApiResponse<T> success(T data) {
        return new ApiResponse<>(data, null, null);
    }

    public static <T> ApiResponse<T> failure(ApiError error) {
        return new ApiResponse<>(null, null, error);
    }

    public static <T> ApiResponse<List<T>> fromPage(Page<T> page) {
        return new ApiResponse<>(page.getContent(), PageMeta.from(page), null);
    }
}
