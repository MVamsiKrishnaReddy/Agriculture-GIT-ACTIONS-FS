package com.klef.sdp.service;

import java.util.List;
import com.klef.sdp.model.Product;

public interface ProductService {

    // Fetch all products
    List<Product> getAllProducts();

    // Fetch products by farmer ID
    List<Product> getProductsByFarmerId(int farmerId);

    // Count products by farmer ID
    int countProductsByFarmerId(int farmerId);
}
