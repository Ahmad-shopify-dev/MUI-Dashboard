import React from 'react'

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Paper from "@mui/material/Paper"
import { Chip, Stack } from '@mui/material';
import CardMedia from '@mui/material/CardMedia';


function PopularProducts() {
  return (
      <Paper sx={{ backgroundColor: '#fff', borderRadius: '20px', padding: '.5rem 1rem', boxShadow: 'none', marginBottom: '1rem' }}>
        <Typography variant='h6' gutterBottom>Popular Products</Typography>

        <Stack spacing={2} direction='column'>
            {
                products && products.map(product => (
                    <Card sx={{ boxShadow: 'none', display: 'flex', alignItems: 'center', gap: '10px' }} >
                        <CardMedia
                            component="img"
                            alt={product.title}
                            height="100"
                            width="100"
                            sx={{
                                width: "70px",
                                height: "70px",
                                borderRadius: '10px',
                                flex: '0 0 70px',
                            }}
                            image={product.image}
                        />
                        <CardContent component='div' sx={{ flex: '1', width: '100%', padding: '0px !important', display: 'flex', direction: 'row', gap: '.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
                            <Typography variant='body' sx={{ color: 'text.secondary', fontWeight: '700' }}>
                                {product.title}
                            </Typography>
                            <Box sx={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: "end",
                                justifyContent: "flex-end"
                            }}>
                                <Typography variant='h6' component='div'>${product.price.toFixed(2)}</Typography>
                                <Chip label={product.status} variant='contained' size='small' 
                                    color={statusColors[product.status]}
                                />
                            </Box>
                        </CardContent>
                    </Card>
                ))
            }
            {/* <Card sx={{ boxShadow: 'none', }}>
                <CardContent>
                    <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
                        Word of the Day
                    </Typography>
                </CardContent>
            </Card> */}
        </Stack>
            
        <Button sx={{ margin: '1rem 0rem', borderRadius: '50px', width: '100%' }} color='inherit' variant='outlined'>View All</Button>
      </Paper>
  )
}

export default PopularProducts

const products = [
    {
        image: "https://picsum.photos/200?random=2",
        title: "Wireless Headphones",
        price: 120,
        status: "In Stock",
    },
    {
        image: "https://picsum.photos/200?random=3",
        title: "Gaming Mouse",
        price: 45,
        status: "Out of Stock",
    },
    {
        image: "https://picsum.photos/200?random=4",
        title: "Mechanical Keyboard",
        price: 89,
        status: "In Stock",
    },
    {
        image: "https://picsum.photos/200?random=5",
        title: "4K Monitor",
        price: 299,
        status: "Limited",
    },
    {
        image: "https://picsum.photos/200?random=6",
        title: "USB-C Hub",
        price: 35,
        status: "In Stock",
    },
];

const statusColors = {
    'In Stock': 'success',
    'Limited': 'warning',
    'Out of Stock': 'error',
};

