package com.stockflow.backend.dto;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

public class ProductResponseDTO {

    @Getter @Setter
    private Long id;
    @Getter @Setter
    private String name;
    @Getter @Setter
    private String sku;
    @Getter @Setter
    private String description;
    @Getter @Setter
    private BigDecimal price;
    @Getter @Setter
    private Integer quantity;
    @Getter @Setter
    private Integer minimumStock;

}
