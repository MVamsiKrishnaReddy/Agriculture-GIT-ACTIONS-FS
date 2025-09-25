package com.klef.sdp.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.klef.sdp.model.Product;
import com.klef.sdp.repository.ProductRepository;

@Service
public class ProductServiceImpl implements ProductService {

    @Autowired
    private ProductRepository productRepository;

    @Override
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    @Override
    public List<Product> getProductsByFarmerId(int farmerId) {
        return productRepository.findByFarmerId(farmerId);
    }

    @Override
    public int countProductsByFarmerId(int farmerId) {
        return productRepository.countByFarmerId(farmerId);
    }
}
