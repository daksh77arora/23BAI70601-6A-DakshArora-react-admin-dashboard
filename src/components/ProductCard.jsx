import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
  Rating,
  Chip,
} from '@mui/material';
import {
  ShoppingCart as ShoppingCartIcon,
  Favorite as FavoriteIcon,
} from '@mui/icons-material';
import { useState } from 'react';

export default function ProductCard({ product }) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}
    >
      {product.discount && (
        <Chip
          label={`-${product.discount}%`}
          color="error"
          size="small"
          sx={{
            position: 'absolute',
            top: 16,
            right: 16,
            fontWeight: 700,
            zIndex: 1,
          }}
        />
      )}

      <CardMedia
        component="img"
        height="200"
        image={product.image}
        alt={product.title}
        sx={{ objectFit: 'cover' }}
      />

      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
          <Typography
            variant="h6"
            component="div"
            sx={{ fontWeight: 600, fontSize: '1.1rem' }}
          >
            {product.title}
          </Typography>
          <Button
            size="small"
            onClick={() => setIsFavorite(!isFavorite)}
            sx={{ minWidth: 'auto', p: 0.5 }}
          >
            <FavoriteIcon
              sx={{
                color: isFavorite ? 'error.main' : 'grey.400',
                fontSize: 24,
              }}
            />
          </Button>
        </Box>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 2, flexGrow: 1 }}
        >
          {product.description}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <Rating value={product.rating} precision={0.5} size="small" readOnly />
          <Typography variant="body2" color="text.secondary">
            ({product.reviews})
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Box>
            {product.discount ? (
              <>
                <Typography
                  variant="h5"
                  color="error.main"
                  sx={{ fontWeight: 700, display: 'inline', mr: 1 }}
                >
                  ${product.discountedPrice}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ textDecoration: 'line-through', display: 'inline' }}
                >
                  ${product.price}
                </Typography>
              </>
            ) : (
              <Typography
                variant="h5"
                color="primary.main"
                sx={{ fontWeight: 700 }}
              >
                ${product.price}
              </Typography>
            )}
          </Box>

          <Button
            variant="contained"
            startIcon={<ShoppingCartIcon />}
            size="small"
            sx={{ borderRadius: 2 }}
          >
            Add
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}