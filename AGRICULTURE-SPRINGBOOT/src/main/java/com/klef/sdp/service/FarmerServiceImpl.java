package com.klef.sdp.service;

import java.io.File;
import java.io.IOException;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.klef.sdp.model.Farmer;
import com.klef.sdp.model.Order;
import com.klef.sdp.model.Product;
import com.klef.sdp.repository.FarmerRepository;
import com.klef.sdp.repository.OrderRepository;
import com.klef.sdp.repository.ProductRepository;

@Service
public class FarmerServiceImpl implements FarmerService {

    @Autowired
    private FarmerRepository farmerRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Override
    public Farmer login(String username, String password) {
        return farmerRepository.findByUsernameAndPassword(username, password);
    }

    @Override
    public void addProduct(Product product, MultipartFile image) throws Exception {
        // save uploaded image to a folder (e.g. "uploads/")
        if (image != null && !image.isEmpty()) {
            String fileName = UUID.randomUUID().toString() + "_" + image.getOriginalFilename();
            String uploadDir = "uploads";

            File dir = new File(uploadDir);
            if (!dir.exists()) {
                dir.mkdirs();
            }

            File dest = new File(dir, fileName);
            try {
                image.transferTo(dest);
                product.setImage(fileName); // store only filename in DB
            } catch (IOException e) {
                throw new Exception("Failed to save image file: " + e.getMessage());
            }
        }

        productRepository.save(product);
    }

    @Override
    public int countProducts(int farmerId) {
        return productRepository.countByFarmerId(farmerId);
    }

    @Override
    public int countOrders(int farmerId) {
        return orderRepository.countByFarmerId(farmerId);
    }

    @Override
    public List<Product> getProductsByFarmer(int farmerId) {
        return productRepository.findByFarmerId(farmerId);
    }

    @Override
    public Product getProductById(int productId) {
        Optional<Product> opt = productRepository.findById(productId);
        return opt.orElse(null);
    }

    @Override
    public void updateProduct(int productId, String name, String category, String description,
                              String cost, String url, MultipartFile image) throws Exception {
        Optional<Product> opt = productRepository.findById(productId);
        if (opt.isPresent()) {
            Product product = opt.get();
            product.setName(name);
            product.setCategory(category);
            product.setDescription(description);

            try {
                product.setCost(Double.parseDouble(cost));
            } catch (NumberFormatException nfe) {
                product.setCost(0.0);
            }

            product.setUrl(url);

            if (image != null && !image.isEmpty()) {
                String fileName = UUID.randomUUID().toString() + "_" + image.getOriginalFilename();
                String uploadDir = "uploads";

                File dir = new File(uploadDir);
                if (!dir.exists()) {
                    dir.mkdirs();
                }

                File dest = new File(dir, fileName);
                try {
                    image.transferTo(dest);
                    product.setImage(fileName);
                } catch (IOException e) {
                    throw new Exception("Failed to save new image: " + e.getMessage());
                }
            }

            productRepository.save(product);
        } else {
            throw new Exception("Product not found with id: " + productId);
        }
    }

    @Override
    public List<Order> getOrdersByFarmer(int farmerId) {
        return orderRepository.findByFarmerId(farmerId);
    }
}
