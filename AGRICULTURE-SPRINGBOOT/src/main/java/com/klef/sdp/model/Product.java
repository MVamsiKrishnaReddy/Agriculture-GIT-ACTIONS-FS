package com.klef.sdp.model;

import jakarta.persistence.*;

@Entity
@Table(name = "product_table")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "product_id")
    private int id;

    // unified names that match the frontend form (cropName -> name)
    @Column(name = "product_name", length = 100, nullable = false)
    private String name;

    @Column(name = "product_category", length = 50)
    private String category;

    // description will hold any textual description and expectedYield can be separate
    @Column(name = "product_description", length = 255)
    private String description;

    @Column(name = "product_expected_yield", length = 100)
    private String expectedYield;

    @Column(name = "product_cost")
    private double cost; // maps to pricePerUnit

    @Column(name = "product_season", length = 50)
    private String season;

    @Column(name = "product_url", length = 255)
    private String url;

    @Column(name = "product_image", length = 255)
    private String image;

    // link product to farmer
    @Column(name = "farmer_id")
    private int farmerId;

    // Getters & Setters
    public int getId() { return id; }
    public void setId(int id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getExpectedYield() { return expectedYield; }
    public void setExpectedYield(String expectedYield) { this.expectedYield = expectedYield; }

    public double getCost() { return cost; }
    public void setCost(double cost) { this.cost = cost; }

    public String getSeason() { return season; }
    public void setSeason(String season) { this.season = season; }

    public String getUrl() { return url; }
    public void setUrl(String url) { this.url = url; }

    public String getImage() { return image; }
    public void setImage(String image) { this.image = image; }

    public int getFarmerId() { return farmerId; }
    public void setFarmerId(int farmerId) { this.farmerId = farmerId; }
}
