import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Stack,
} from '@mui/material';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function CustomerBuyProducts() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [orderQuantity, setOrderQuantity] = useState(1);
  const [loading, setLoading] = useState(false);

  // Base URL from environment variable
  const baseUrl = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const resp = await axios.get(`${baseUrl}/product/viewallproducts`);
        setProducts(resp.data);
      } catch (err) {
        toast.error('Failed to load products. ' + err.message, { position: 'top-center' });
      }
    };
    fetchProducts();
  }, []);

  const handleOrderClick = (product) => {
    setSelectedProduct(product);
    setOrderQuantity(1);
  };

  const handleCloseDialog = () => {
    setSelectedProduct(null);
  };

  const handlePlaceOrder = async () => {
    if (orderQuantity < 1) {
      toast.error('Quantity must be at least 1', { position: 'top-center' });
      return;
    }
    setLoading(true);
    try {
      const customerId = JSON.parse(sessionStorage.getItem('customer'))?.id;
      if (!customerId) {
        toast.error('Please login as customer to place an order', { position: 'top-center' });
        setLoading(false);
        return;
      }

      const orderData = {
        productId: selectedProduct.id,
        customerId,
        quantity: orderQuantity,
      };

      await axios.post(`${baseUrl}/customer/placeorder`, orderData);
      toast.success('Order placed successfully!', { position: 'top-center' });
      setSelectedProduct(null);
    } catch (err) {
      toast.error(err.response?.data || 'Failed to place order', { position: 'top-center' });
    }
    setLoading(false);
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom fontWeight="bold" color="primary" textAlign="center">
        Available Products
      </Typography>
      {products.length === 0 ? (
        <Typography textAlign="center" sx={{ mt: 4 }}>
          No products available at the moment.
        </Typography>
      ) : (
        <TableContainer component={Paper}>
          <Table aria-label="products table">
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Crop Name</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Description</TableCell>
                <TableCell>Cost per Kg</TableCell>
                <TableCell>Season</TableCell>
                <TableCell>Image</TableCell>
                <TableCell align="center">Order</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {products.map((prod) => (
                <TableRow key={prod.id}>
                  <TableCell>{prod.id}</TableCell>
                  <TableCell>{prod.name}</TableCell>
                  <TableCell>{prod.category}</TableCell>
                  <TableCell>{prod.description}</TableCell>
                  <TableCell>₹{prod.cost}</TableCell>
                  <TableCell>{prod.season || 'N/A'}</TableCell>
                  <TableCell>
                    <img
                      src={`${baseUrl}/product/displayproductimage?id=${prod.id}`}
                      alt={prod.name}
                      style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 4 }}
                    />
                  </TableCell>
                  <TableCell align="center">
                    <Button variant="contained" size="small" onClick={() => handleOrderClick(prod)}>
                      Buy
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <Dialog open={!!selectedProduct} onClose={handleCloseDialog}>
        <DialogTitle>Order {selectedProduct?.name}</DialogTitle>
        <DialogContent dividers>
          <Stack spacing={3} sx={{ minWidth: 300, pt: 1 }}>
            <Typography>Price: ₹{selectedProduct?.cost} per Kg</Typography>
            <TextField
              label="Quantity (Kg)"
              type="number"
              min={1}
              value={orderQuantity}
              onChange={(e) => setOrderQuantity(Number(e.target.value))}
              fullWidth
              autoFocus
            />
            <Typography>Total Cost: ₹{orderQuantity * (selectedProduct?.cost || 0)}</Typography>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} color="inherit" disabled={loading}>
            Cancel
          </Button>
          <Button onClick={handlePlaceOrder} variant="contained" disabled={loading}>
            Place Order
          </Button>
        </DialogActions>
      </Dialog>

      <ToastContainer />
    </Box>
  );
}
