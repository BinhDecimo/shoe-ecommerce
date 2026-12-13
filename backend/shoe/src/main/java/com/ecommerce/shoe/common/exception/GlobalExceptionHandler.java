package com.ecommerce.shoe.common.exception;

import com.ecommerce.shoe.common.response.ApiError;
import com.ecommerce.shoe.common.response.ApiResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

import java.util.List;

@RestControllerAdvice
public class GlobalExceptionHandler {

    private static final Logger log = LoggerFactory.getLogger(GlobalExceptionHandler.class);

    @ExceptionHandler(ProductNotFoundException.class)
    public ResponseEntity<ApiResponse<Void>> handleProductNotFound(ProductNotFoundException exception) {
        ApiError error = new ApiError(
                "PRODUCT_NOT_FOUND",
                exception.getMessage(),
                List.of()
        );
        ApiResponse<Void> response = ApiResponse.failure(error);
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
    }

    @ExceptionHandler(MethodArgumentTypeMismatchException.class)
    public ResponseEntity<ApiResponse<Void>> handleMethodArgumentTypeMismatch(MethodArgumentTypeMismatchException exception) {
        ApiError error = new ApiError(
                "VALIDATION_FAILED",
                "The parameter '" + exception.getName() + "' is invalid.",
                List.of()
        );
        ApiResponse<Void> response = ApiResponse.failure(error);
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
    }

    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<ApiResponse<Void>> handleIllegalArgument(IllegalArgumentException exception) {
        ApiError error = new ApiError(
                "VALIDATION_FAILED",
                "The request parameters are invalid.",
                List.of()
        );
        ApiResponse<Void> response = ApiResponse.failure(error);
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiResponse<Void>> handleUnexpectedException(Exception exception) {
        log.error("Unexpected application error", exception);

        ApiError error = new ApiError(
                "INTERNAL_SERVER_ERROR",
                "An unexpected error occurred.",
                List.of()
        );
        ApiResponse<Void> response = ApiResponse.failure(error);
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
    }
}
