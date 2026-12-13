package com.ecommerce.shoe.common.exception;

public class ProductNotFoundException extends RuntimeException {

    public ProductNotFoundException() {
        super("Product is not available.");
    }
}
