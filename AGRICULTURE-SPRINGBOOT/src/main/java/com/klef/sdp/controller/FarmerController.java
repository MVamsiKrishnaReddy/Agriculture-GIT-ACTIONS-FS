package com.klef.sdp.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.klef.sdp.model.Product;
import com.klef.sdp.model.Order;
import com.klef.sdp.model.Farmer;
import com.klef.sdp.service.FarmerService;

@RestController
@RequestMapping("/farmer")
@CrossOrigin("*")
public class FarmerController {

    @Autowired
    private FarmerService farmerService;

    @PostMapping("/login")
    public ResponseEntity<?> farmerLogin(@RequestBody Map<String, String> loginData) {
        String username = loginData.get("username");
        String password = loginData.get("password");

        Farmer farmer = farmerService.login(username, password);
        if (farmer != null) {
            return ResponseEntity.ok(Map.of("success", true, "farmerId", farmer.getId()));
        } else {
            return ResponseEntity.ok(Map.of("success", false));
        }
    }

    // Accept crop fields same as frontend: cropName, cropCategory, description, expectedYield, pricePerUnit, season, image
    @PostMapping("/addcrop")
    public ResponseEntity<String> addCrop(@RequestParam String cropName,
                                          @RequestParam String cropCategory,
                                          @RequestParam(required = false) String description,
                                          @RequestParam(required = false) String expectedYield,
                                          @RequestParam String pricePerUnit,
                                          @RequestParam String season,
                                          @RequestParam(required = false) Integer farmerId, // can come from session in frontend
                                          @RequestParam(required = false) MultipartFile image) {
        try {
            // map received params to Product entity
            Product p = new Product();
            p.setName(cropName);
            p.setCategory(cropCategory);
            p.setDescription(description);
            p.setExpectedYield(expectedYield);
            try {
                double cost = Double.parseDouble(pricePerUnit);
                p.setCost(cost);
            } catch (NumberFormatException nfe) {
                p.setCost(0.0);
            }
            p.setSeason(season);
            if (farmerId != null) p.setFarmerId(farmerId);

            // delegate to farmerService to handle saving image + product persistence
            farmerService.addProduct(p, image);

            return ResponseEntity.ok("Crop added successfully");
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Failed to add crop: " + e.getMessage());
        }
    }

    @GetMapping("/productcount")
    public ResponseEntity<Map<String, Integer>> productCount(@RequestParam int farmerId) {
        int count = farmerService.countProducts(farmerId);
        return ResponseEntity.ok(Map.of("count", count));
    }

    @GetMapping("/orderscount")
    public ResponseEntity<Map<String, Integer>> ordersCount(@RequestParam int farmerId) {
        int count = farmerService.countOrders(farmerId);
        return ResponseEntity.ok(Map.of("count", count));
    }

    @GetMapping("/products")
    public ResponseEntity<List<Product>> getProductsByFarmer(@RequestParam int farmerId) {
        List<Product> products = farmerService.getProductsByFarmer(farmerId);
        return ResponseEntity.ok(products);
    }

    @GetMapping("/product/{productId}")
    public ResponseEntity<Product> getProductById(@PathVariable int productId) {
        Product product = farmerService.getProductById(productId);
        if (product != null) return ResponseEntity.ok(product);
        else return ResponseEntity.notFound().build();
    }

    @PutMapping("/updateproduct/{productId}")
    public ResponseEntity<String> updateProduct(@PathVariable int productId,
                                               @RequestParam String name,
                                               @RequestParam String category,
                                               @RequestParam String description,
                                               @RequestParam String cost,
                                               @RequestParam String url,
                                               @RequestParam(required = false) MultipartFile image) {
        try {
            farmerService.updateProduct(productId, name, category, description, cost, url, image);
            return ResponseEntity.ok("Product updated successfully");
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Failed to update product: " + e.getMessage());
        }
    }

    @GetMapping("/orders")
    public ResponseEntity<List<Order>> getOrdersByFarmer(@RequestParam int farmerId) {
        List<Order> orders = farmerService.getOrdersByFarmer(farmerId);
        return ResponseEntity.ok(orders);
    }
}
