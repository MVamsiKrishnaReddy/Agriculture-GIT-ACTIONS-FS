import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button } from '@mui/material';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Link } from 'react-router-dom';

export default function ViewMyProducts() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState('');
  const baseUrl = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const farmerId = sessionStorage.getItem('farmerId');
        const response = await axios.get(`${baseUrl}/farmer/products?farmerId=${farmerId}`);
        setProducts(response.data);
        setError('');
      } catch (err) {
        setError('Failed to fetch products: ' + err.message);
        toast.error('Failed to fetch products', { position: 'top-center' });
      }
    };

    fetchProducts();
  }, [baseUrl]);

  return (
    <Box sx={{ mt: 5, px: 3 }}>
      <Typography variant="h5" gutterBottom>
        My Products
      </Typography>

      {error && <Typography color="error">{error}</Typography>}

      <TableContainer component={Paper}>
        <Table aria-label="my products table" size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Cost</TableCell>
              <TableCell>URL</TableCell>
              <TableCell>Image</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center">No Products Found</TableCell>
              </TableRow>
            ) : (
              products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>{product.id}</TableCell>
                  <TableCell>{product.name}</TableCell>
                  <TableCell>{product.category}</TableCell>
                  <TableCell>{product.description}</TableCell>
                  <TableCell>₹{product.cost}</TableCell>
                  <TableCell>
                    <a href={product.url} target="_blank" rel="noopener noreferrer">Visit</a>
                  </TableCell>
                  <TableCell>
                    <img
                      src={`${baseUrl}/product/displayproductimage?id=${product.id}`}
                      alt={product.name}
                      style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 4 }}
                    />
                  </TableCell>
                  <TableCell>
                    <Button
                      component={Link}
                      to={`/updateproduct/${product.id}`}
                      size="small"
                      variant="outlined"
                      color="primary"
                      sx={{ mr: 1 }}
                    >
                      Edit
                    </Button>
                    {/* Optionally add a Delete button here */}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <ToastContainer />
    </Box>
  );
}
