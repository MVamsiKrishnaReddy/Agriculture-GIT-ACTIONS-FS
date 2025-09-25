package com.klef.sdp.service;

import com.klef.sdp.model.Customer;

public interface CustomerService 
{
  public String registration(Customer customer);
  public Customer customerlogin(String username,String password);
  
  public String updateprofile(Customer customer);
}