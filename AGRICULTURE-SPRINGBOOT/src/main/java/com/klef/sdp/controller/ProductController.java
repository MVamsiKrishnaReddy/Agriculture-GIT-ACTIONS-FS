package com.klef.sdp.controller;

import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.util.List;

import jakarta.servlet.http.HttpServletResponse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.util.StreamUtils;
import org.springframework.web.bind.annotation.*;

import com.klef.sdp.model.Product;
import com.klef.sdp.repository.ProductRepository;
import com.klef.sdp.service.ProductService;

@RestController
@RequestMapping("/product")
@CrossOrigin("*")
public class ProductController {

    @Autowired
    private ProductRepository productRepository;
    @Autowired
    private ProductService productService;

    // serve product image: /product/displayproductimage?id=123
    @GetMapping("/displayproductimage")
    public void displayProductImage(@RequestParam int id, HttpServletResponse response) throws IOException {
        Product product = productRepository.findById(id).orElse(null);
        if (product == null || product.getImage() == null) {
            response.setStatus(HttpServletResponse.SC_NOT_FOUND);
            return;
        }

        File file = new File("uploads", product.getImage());
        if (!file.exists()) {
            response.setStatus(HttpServletResponse.SC_NOT_FOUND);
            return;
        }

        response.setContentType("image/jpeg"); // assuming jpeg, adjust if needed
        StreamUtils.copy(new FileInputStream(file), response.getOutputStream());
    }
    @GetMapping("/viewallproducts")
    public List<Product> viewAllProducts() {
        return productService.getAllProducts();
    }

}
