package com.ecommerce.shoe.repository;

import com.ecommerce.shoe.entity.Size;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SizeRepository extends JpaRepository<Size, Integer> {

    List<Size> findAllByOrderByDisplayOrderAscNameAsc();
}
