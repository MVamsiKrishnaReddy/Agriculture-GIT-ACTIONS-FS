package com.klef.sdp.service;

import java.util.List;

import com.klef.sdp.model.Customer;
import com.klef.sdp.model.Farmer;
import com.klef.sdp.model.Product;

public interface AdminService {

    String addFarmer(Farmer farmer);

    List<Farmer> viewAllFarmers();

    String deleteFarmer(int fid);

    List<Customer> viewAllCustomers();

    String deleteCustomer(int cid);

    List<Product> viewAllProducts();

}
