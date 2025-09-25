package com.klef.sdp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.klef.sdp.model.Admin;
import com.klef.sdp.model.Customer;
import com.klef.sdp.model.Farmer;
import com.klef.sdp.model.Product;
import com.klef.sdp.repository.AdminRepository;
import com.klef.sdp.service.AdminService;

import java.util.List;

@RestController
@RequestMapping("/admin")
@CrossOrigin("*")
public class AdminController {

    @Autowired
    private AdminService adminService;

    @Autowired
    private AdminRepository adminRepository;

    @PostMapping("/addFarmer")
    public ResponseEntity<String> addFarmer(@RequestBody Farmer farmer) {
        try {
            String output = adminService.addFarmer(farmer);
            return ResponseEntity.ok(output);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Farmer Registration Failed: " + e.getMessage());
        }
    }

    @GetMapping("/viewFarmers")
    public ResponseEntity<List<Farmer>> viewFarmers() {
        try {
            return ResponseEntity.ok(adminService.viewAllFarmers());
        } catch (Exception e) {
            return ResponseEntity.status(500).build();
        }
    }

    @DeleteMapping("/deleteFarmer")
    public ResponseEntity<String> deleteFarmer(@RequestParam int fid) {
        try {
            String output = adminService.deleteFarmer(fid);
            return ResponseEntity.ok(output);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Failed to delete farmer: " + e.getMessage());
        }
    }

    @GetMapping("/viewallcustomers")
    public ResponseEntity<List<Customer>> viewCustomers() {
        try {
            return ResponseEntity.ok(adminService.viewAllCustomers());
        } catch (Exception e) {
            return ResponseEntity.status(500).build();
        }
    }

    @DeleteMapping("/deletecustomer")
    public ResponseEntity<String> deleteCustomer(@RequestParam int cid) {
        try {
            String output = adminService.deleteCustomer(cid);
            return ResponseEntity.ok(output);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Failed to delete customer: " + e.getMessage());
        }
    }

    @GetMapping("/viewallproducts")
    public ResponseEntity<List<Product>> viewProducts() {
        try {
            return ResponseEntity.ok(adminService.viewAllProducts());
        } catch (Exception e) {
            return ResponseEntity.status(500).build();
        }
    }

    // ---- NEW: admin login endpoint (was missing) ----
    @PostMapping("/checkadminlogin")
    public ResponseEntity<?> checkAdminLogin(@RequestBody Admin admin) {
        try {
            Admin dbAdmin = adminRepository.findByUsernameAndPassword(admin.getUsername(), admin.getPassword());
            if (dbAdmin != null) {
                return ResponseEntity.ok(dbAdmin);
            } else {
                return ResponseEntity.status(401).body("Invalid Username or Password");
            }
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Login failed: " + e.getMessage());
        }
    }
}
