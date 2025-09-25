package com.klef.sdp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.klef.sdp.model.Customer;
import com.klef.sdp.model.Farmer;
import com.klef.sdp.model.Product;
import com.klef.sdp.repository.CustomerRepository;
import com.klef.sdp.repository.FarmerRepository;
import com.klef.sdp.repository.ProductRepository;

@Service
public class AdminServiceImpl implements AdminService {

    @Autowired
    private FarmerRepository farmerRepository;

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private ProductRepository productRepository;

    @Override
    public String addFarmer(Farmer farmer) {
        farmerRepository.save(farmer);
        return "Farmer Registered Successfully";
    }

    @Override
    public List<Farmer> viewAllFarmers() {
        return farmerRepository.findAll();
    }

    @Override
    public String deleteFarmer(int fid) {
        Optional<Farmer> farmer = farmerRepository.findById(fid);
        if (farmer.isPresent()) {
            farmerRepository.deleteById(fid);
            return "Farmer deleted successfully";
        }
        return "Farmer not found";
    }

    @Override
    public List<Customer> viewAllCustomers() {
        return customerRepository.findAll();
    }

    @Override
    public String deleteCustomer(int cid) {
        Optional<Customer> customer = customerRepository.findById(cid);
        if (customer.isPresent()) {
            customerRepository.deleteById(cid);
            return "Customer deleted successfully";
        }
        return "Customer not found";
    }

    @Override
    public List<Product> viewAllProducts() {
        return productRepository.findAll();
    }

}
