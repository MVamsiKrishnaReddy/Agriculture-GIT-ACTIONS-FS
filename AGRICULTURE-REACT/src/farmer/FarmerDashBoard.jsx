import React, { useEffect, useState } from 'react';
import { Box, Card, CardContent, Typography, Grid } from '@mui/material';
import InventoryIcon from '@mui/icons-material/Inventory';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import axios from 'axios';

export default function FarmerDashBoard() {
  const [productCount, setProductCount] = useState(null);
  const [ordersCount, setOrdersCount] = useState(null);

  // Base URL from environment variable
  const baseUrl = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const farmerId = sessionStorage.getItem('farmerId');
        const productResp = await axios.get(`${baseUrl}/farmer/productcount?farmerId=${farmerId}`);
        const ordersResp = await axios.get(`${baseUrl}/farmer/orderscount?farmerId=${farmerId}`);
        setProductCount(productResp.data.count); // Expected { count: number }
        setOrdersCount(ordersResp.data.count);
      } catch (error) {
        setProductCount('N/A');
        setOrdersCount('N/A');
        console.error('Failed to fetch counts', error);
      }
    };
    fetchCounts();
  }, [baseUrl]);

  return (
    <Box sx={{ p: 4, backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <Typography variant="h4" gutterBottom textAlign="center" color="primary" fontWeight="bold">
        Farmer Dashboard
      </Typography>
      <Grid container spacing={4} justifyContent="center" sx={{ mt: 2 }}>
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ bgcolor: '#1976d2', color: 'white', textAlign: 'center', p: 4, boxShadow: 3 }}>
            <InventoryIcon sx={{ fontSize: 60, mb: 2 }} />
            <Typography variant="h5" fontWeight="bold">Total Products</Typography>
            <Typography sx={{ fontSize: 32, mt: 1 }}>
              {productCount !== null ? productCount : 'Loading...'}
            </Typography>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ bgcolor: '#388e3c', color: 'white', textAlign: 'center', p: 4, boxShadow: 3 }}>
            <ShoppingCartIcon sx={{ fontSize: 60, mb: 2 }} />
            <Typography variant="h5" fontWeight="bold">Orders Placed</Typography>
            <Typography sx={{ fontSize: 32, mt: 1 }}>
              {ordersCount !== null ? ordersCount : 'Loading...'}
            </Typography>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
