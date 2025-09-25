package com.klef.sdp.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.klef.sdp.model.Product;

@Repository
public interface ProductRepository extends JpaRepository<Product, Integer> {

    // Find products by farmer ID (field name is farmerId in Product)
    List<Product> findByFarmerId(int farmerId);

    // Count products by farmer ID
    int countByFarmerId(int farmerId);
}
