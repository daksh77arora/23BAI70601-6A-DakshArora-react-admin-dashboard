import { Grid, Box, Typography, TextField, InputAdornment } from '@mui/material';
import { Search as SearchIcon } from '@mui/icons-material';
import ProductCard from '../components/ProductCard';
import { useState } from 'react';

const products = [
  {
    id: 1,
    title: 'Wireless Headphones',
    description: 'Premium noise-cancelling headphones with 30-hour battery life',
    price: 299,
    discountedPrice: 249,
    discount: 17,
    rating: 4.5,
    reviews: 234,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=300&fit=crop',
  },
  {
    id: 2,
    title: 'Smart Watch Pro',
    description: 'Advanced fitness tracking with heart rate monitoring',
    price: 399,
    rating: 4.8,
    reviews: 567,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=300&fit=crop',
  },
  {
    id: 3,
    title: 'Laptop Stand',
    description: 'Ergonomic aluminum stand for better posture',
    price: 49,
    discountedPrice: 39,
    discount: 20,
    rating: 4.3,
    reviews: 189,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=300&fit=crop',
  },
  {
    id: 4,
    title: 'USB-C Hub',
    description: '7-in-1 multiport adapter for modern laptops',
    price: 79,
    rating: 4.6,
    reviews: 342,
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500&h=300&fit=crop',
  },
  {
    id: 5,
    title: 'Mechanical Keyboard',
    description: 'RGB backlit gaming keyboard with tactile switches',
    price: 159,
    discountedPrice: 129,
    discount: 19,
    rating: 4.7,
    reviews: 423,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=300&fit=crop',
  },
  {
    id: 6,
    title: 'Wireless Mouse',
    description: 'Ergonomic design with precision tracking',
    price: 69,
    rating: 4.4,
    reviews: 278,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=300&fit=crop',
  },
];

export default function Products() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          Our Products
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Browse our collection of high-quality tech products
        </Typography>

        <TextField
          fullWidth
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          sx={{ maxWidth: 500 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      <Grid container spacing={3}>
        {filteredProducts.map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>

      {filteredProducts.length === 0 && (
        <Box
          sx={{
            textAlign: 'center',
            py: 8,
          }}
        >
          <Typography variant="h6" color="text.secondary">
            No products found
          </Typography>
        </Box>
      )}
    </Box>
  );
}