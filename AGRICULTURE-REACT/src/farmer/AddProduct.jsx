import React, { useState } from 'react';
import axios from 'axios';
import {
  TextField,
  Button,
  Typography,
  Box,
  Paper,
  Stack,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function AddProduct() {
  const [formData, setFormData] = useState({
    cropName: '',
    cropCategory: '',
    description: '',
    expectedYield: '',
    pricePerUnit: '',
    season: '',
    image: null,
  });

  const cropCategories = ['Vegetable', 'Fruit', 'Grain', 'Legume', 'Herb', 'Other'];
  const seasons = ['Winter', 'Spring', 'Summer', 'Autumn'];

  // Base URL from environment variable
  const baseUrl = import.meta.env.VITE_API_URL;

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
      data.append('cropName', formData.cropName);
      data.append('cropCategory', formData.cropCategory);
      data.append('description', formData.description);
      data.append('expectedYield', formData.expectedYield);
      data.append('pricePerUnit', formData.pricePerUnit);
      data.append('season', formData.season);
      if (formData.image) data.append('image', formData.image);

      await axios.post(`${baseUrl}/farmer/addcrop`, data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      toast.success('Crop added successfully!', { position: 'top-center' });
      setFormData({
        cropName: '',
        cropCategory: '',
        description: '',
        expectedYield: '',
        pricePerUnit: '',
        season: '',
        image: null,
      });
    } catch (err) {
      toast.error(err.response?.data || 'An unexpected error occurred', { position: 'top-center' });
    }
  };

  return (
    <Box sx={{ maxWidth: 650, mx: 'auto', mt: 8, p: 4 }}>
      <Paper elevation={6} sx={{ p: 5, borderRadius: 3 }}>
        <Typography variant="h4" component="h1" textAlign="center" gutterBottom fontWeight="bold" color="primary">
          Add New Crop
        </Typography>
        <form onSubmit={handleSubmit} noValidate>
          <Stack spacing={3}>
            <TextField
              fullWidth
              required
              id="cropName"
              label="Crop Name"
              variant="outlined"
              value={formData.cropName}
              onChange={handleChange}
              autoFocus
            />

            <FormControl fullWidth required variant="outlined">
              <InputLabel id="category-label">Crop Category</InputLabel>
              <Select
                labelId="category-label"
                id="cropCategory"
                value={formData.cropCategory}
                label="Crop Category"
                onChange={handleChange}
              >
                {cropCategories.map((cat) => (
                  <MenuItem key={cat} value={cat}>
                    {cat}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              fullWidth
              required
              id="description"
              label="Description"
              variant="outlined"
              multiline
              rows={4}
              value={formData.description}
              onChange={handleChange}
            />

            <TextField
              fullWidth
              required
              id="expectedYield"
              label="Expected Yield (in Kg)"
              type="number"
              variant="outlined"
              value={formData.expectedYield}
              onChange={handleChange}
              inputProps={{ min: 0 }}
            />

            <TextField
              fullWidth
              required
              id="pricePerUnit"
              label="Price per Kg (₹)"
              type="number"
              variant="outlined"
              value={formData.pricePerUnit}
              onChange={handleChange}
              inputProps={{ min: 0, step: 0.01 }}
            />

            <FormControl fullWidth required variant="outlined">
              <InputLabel id="season-label">Season</InputLabel>
              <Select
                labelId="season-label"
                id="season"
                value={formData.season}
                label="Season"
                onChange={handleChange}
              >
                {seasons.map((season) => (
                  <MenuItem key={season} value={season}>
                    {season}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <Box>
              <Typography variant="subtitle1" gutterBottom>
                Crop Image
              </Typography>
              <input id="image" type="file" accept="image/*" onChange={handleChange} style={{ width: '100%' }} />
            </Box>

            <Button variant="contained" type="submit" color="primary" size="large" sx={{ pt: 1.5, pb: 1.5 }}>
              Add Crop
            </Button>
          </Stack>
        </form>
      </Paper>
      <ToastContainer />
    </Box>
  );
}
