package com.ecommerce.shoe.repository;

import com.ecommerce.shoe.entity.Color;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ColorRepository extends JpaRepository<Color, Integer> {

    List<Color> findAllByOrderByNameAsc();
}
