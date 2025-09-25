package com.klef.sdp.service;

import java.util.List;

import org.springframework.web.multipart.MultipartFile;

import com.klef.sdp.model.Farmer;
import com.klef.sdp.model.Order;
import com.klef.sdp.model.Product;

public interface FarmerService {

    Farmer login(String username, String password);

    // add new crop/product
    void addProduct(Product product, MultipartFile image) throws Exception;

    // counts
    int countProducts(int farmerId);
    int countOrders(int farmerId);

    // products
    List<Product> getProductsByFarmer(int farmerId);
    Product getProductById(int productId);
    void updateProduct(int productId, String name, String category, String description,
                       String cost, String url, MultipartFile image) throws Exception;

    // orders
    List<Order> getOrdersByFarmer(int farmerId);
}
