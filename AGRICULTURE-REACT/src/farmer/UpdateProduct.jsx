import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Typography, TextField, Button } from '@mui/material';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function UpdateProduct() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const baseUrl = import.meta.env.VITE_API_URL;

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
    cost: '',
    url: '',
    image: null,
  });
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchProduct() {
      try {
        const response = await axios.get(`${baseUrl}/farmer/product/${productId}`);
        setFormData({
          name: response.data.name,
          category: response.data.category,
          description: response.data.description,
          cost: response.data.cost,
          url: response.data.url,
          image: null,
        });
        setError('');
      } catch {
        setError('Failed to load product details.');
      }
    }

    if (productId) fetchProduct();
  }, [productId, baseUrl]);

  const handleChange = (e) => {
    const { id, value, files } = e.target;
    if (id === 'image') {
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [id]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('category', formData.category);
      data.append('description', formData.description);
      data.append('cost', formData.cost);
      data.append('url', formData.url);
      if (formData.image) data.append('image', formData.image);

      await axios.put(`${baseUrl}/farmer/updateproduct/${productId}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      toast.success('Product updated successfully!', { position: 'top-center' });
      navigate('/viewmyproducts');
    } catch (err) {
      toast.error(err.response?.data || 'Something went wrong.', { position: 'top-center' });
    }
  };

  return (
    <Box
      sx={{
        maxWidth: 600,
        mx: 'auto',
        mt: 5,
        p: 3,
        bgcolor: 'background.paper',
        borderRadius: 2,
        boxShadow: 3,
      }}
    >
      <Typography variant="h5" textAlign="center" mb={3}>
        Update Product
      </Typography>

      {error && (
        <Typography color="error" textAlign="center" mb={2}>
          {error}
        </Typography>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <TextField
          id="name"
          label="Product Name"
          fullWidth
          margin="normal"
          required
          value={formData.name}
          onChange={handleChange}
        />
        <TextField
          id="category"
          label="Category"
          fullWidth
          margin="normal"
          required
          value={formData.category}
          onChange={handleChange}
        />
        <TextField
          id="description"
          label="Description"
          multiline
          rows={3}
          fullWidth
          margin="normal"
          required
          value={formData.description}
          onChange={handleChange}
        />
        <TextField
          id="cost"
          label="Cost"
          type="number"
          fullWidth
          margin="normal"
          required
          value={formData.cost}
          onChange={handleChange}
        />
        <TextField
          id="url"
          label="Product URL"
          type="url"
          fullWidth
          margin="normal"
          value={formData.url}
          onChange={handleChange}
        />

        <Typography variant="body1" mt={2} mb={1}>
          Product Image
        </Typography>
        <input
          type="file"
          id="image"
          accept="image/*"
          onChange={handleChange}
          style={{ marginBottom: 20 }}
        />

        <Button variant="contained" color="primary" type="submit" fullWidth>
          Update Product
        </Button>
      </form>
      <ToastContainer />
    </Box>
  );
}
