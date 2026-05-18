import { Box, Grid, Stack, Typography } from '@mui/material'
import React from 'react'
import TopBar from '../components/TopBar'
import Overview from '../components/Overview'
import ProductView from '../components/ProductView'
import PopularProducts from '../components/PopularProducts'
import Comments from '../components/Comments'

function Dashboard() {
  return (
    <Stack spacing={2} direction={{ xs: 'column', sm: 'column', lg: 'column' }}>
        <TopBar />
        <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 8, lg: 8 }}>
                <Overview />
                <ProductView />
            </Grid>
            <Grid size={{ xs: 12, md: 4, lg: 4 }}>
                <PopularProducts />
                <Comments />
            </Grid>
        </Grid>
    </Stack>
  )
}

export default Dashboard
