package com.stockflow.backend.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Entity
@Table(name = "products")
public class Product {

    @Id
    @Getter
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Getter @Setter
    @Column(nullable = false)
    private String name;

    @Getter @Setter
    @Column(nullable = false, unique = true)
    private String sku;

    @Getter @Setter
    private String description;

    @Getter @Setter
    @Column(nullable = false)
    private BigDecimal price;

    @Getter @Setter
    @Column(nullable = false)
    private Integer quantity;

    @Getter @Setter
    @Column(nullable = false)
    private Integer minimumStock;

    public Product(){}
}
