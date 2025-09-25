package com.klef.sdp.controller;

import java.util.Date;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.klef.sdp.model.Customer;
import com.klef.sdp.model.Order;
import com.klef.sdp.model.Product;
import com.klef.sdp.repository.CustomerRepository;
import com.klef.sdp.repository.OrderRepository;
import com.klef.sdp.repository.ProductRepository;

@RestController
@RequestMapping("/order")
@CrossOrigin("*")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private CustomerRepository customerRepository;

    // place order
    @PostMapping("/place")
    public ResponseEntity<?> placeOrder(@RequestBody Order orderRequest) {
        try {
            Optional<Product> prodOpt = productRepository.findById(orderRequest.getProductId());
            Optional<Customer> custOpt = customerRepository.findById(orderRequest.getCustomerId());

            if (prodOpt.isEmpty() || custOpt.isEmpty()) {
                return ResponseEntity.badRequest().body("Invalid product or customer ID");
            }

            Product product = prodOpt.get();

            Order order = new Order();
            order.setProductId(orderRequest.getProductId());
            order.setCustomerId(orderRequest.getCustomerId());
            order.setQuantity(orderRequest.getQuantity());
            order.setFarmerId(product.getFarmerId());
            order.setOrderDate(new Date());

            double totalCost = product.getCost() * orderRequest.getQuantity();
            order.setTotalCost(totalCost);
            order.setStatus("Placed");

            orderRepository.save(order);

            return ResponseEntity.ok(order);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Failed to place order: " + e.getMessage());
        }
    }
}
