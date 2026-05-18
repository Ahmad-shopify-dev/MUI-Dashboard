import styled from '@emotion/styled'
import { PersonOutlineOutlined, ArrowDownwardOutlined, FolderOutlined, ArrowForwardIosOutlined, ArrowUpwardOutlined } from '@mui/icons-material';
import { Autocomplete, TextField, Paper, Stack, Typography, Box, Chip, AvatarGroup, Avatar, Button } from '@mui/material'
import React from 'react'


const CustomAutocomplete = styled(Autocomplete)(() => (
    {
        '& .MuiInputBase-root': {
            borderRadius: '50px'
        }
    }
));

function Overview() {
  return (
    <Paper sx={{ backgroundColor: '#fff', borderRadius: '20px', padding: '1.5rem', boxShadow: 'none', }}>
        <Stack direction={'row'} sx={{ alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <Typography variant='h6'>Overview</Typography>
              <CustomAutocomplete
                value={monthlyReports[0]}
                disablePortal
                options={monthlyReports}
                sx={{ width: 300 }}
                renderInput={(params) => <TextField {...params} />}
            />
        </Stack>
        <Stack spacing={1} direction={{ sm: 'column', md: 'column', lg: 'row' }} sx={{ flexWrap: "wrap", borderRadius: '20px', backgroundColor: '#efefef !important', padding: '1rem', marginBottom: '3rem' }}>      
            <Box component="div" sx={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '1rem', backgroundColor: '#fff', borderRadius: '20px', padding: '1.5rem' }}>
                <Stack direction="row" spacing={1}>
                    <PersonOutlineOutlined />
                    <Typography variant='text'>Customers</Typography>
                </Stack>
                <Stack direction="row" spacing={3} sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography variant='h2' sx={{ fontWeight: '700' }}>1,229</Typography>
                    <Stack sx={{ alignItems: 'flex-start'}} spacing={0}>
                        <Chip variant="outlined" label="36.8%" color='warning' icon={<ArrowDownwardOutlined />} />
                        <Typography variant='text'>vs last month</Typography>
                    </Stack>
                </Stack>
            </Box>
            <Box component="div" sx={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '1rem', backgroundColor: '#fff', borderRadius: '20px', padding: '1.5rem', }}>
                <Stack direction="row" spacing={1}>
                    <FolderOutlined />
                    <Typography variant='text'>Balance</Typography>
                </Stack>
                  <Stack direction="row" spacing={3} sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography variant='h2' sx={{ fontWeight: '700' }}>256k</Typography>
                    <Stack sx={{ alignItems: 'flex-start' }} spacing={0}>
                        <Chip variant="outlined" label="36.8%" color='success' icon={<ArrowUpwardOutlined />} />
                        <Typography variant='text'>vs last month</Typography>
                    </Stack>
                </Stack>
            </Box>
        </Stack>
        <Stack direction="column" spacing={3}>
            <Box element='div' sx={{ marginBottom: '2rem' }}>
                <Typography variant="subtitle1" sx={{ fontWeight: '700' }}>857 new customers today!</Typography>
                <Typography variant='body2'>Send a welcome message to all new customers.</Typography>
            </Box>
            <Stack direction='row' spacing={{ xs: 4, lg: 5 }} sx={{ justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', rowGap: '1rem' }}>
                {
                    currentUsers && currentUsers.map(user => (
                        <Stack direction='column' sx={{ alignItems: 'center' }} spacing={1}>
                            <Avatar alt={user.name} src={user.icon}/>
                            <Typography variant='body2'>{user.name}</Typography>
                        </Stack>
                    ))
                }
                <Stack direction='column' sx={{ alignItems: 'center', justifyContent: 'center' }} spacing={1}>
                    <Button variant='outlined' color='inherit' sx={{ minWidth: 'unset', borderRadius: '50%', height: '40px', width: '40px !important' }}>
                        <ArrowForwardIosOutlined />
                    </Button>
                    <Typography variant='body2'>View All</Typography>
                </Stack>
            </Stack>
        </Stack>
    </Paper>
  )
}

export default Overview

const monthlyReports = ["Last Month", "Current Month", "Last Week", "First Week"];

const currentUsers = [
    {
        icon: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXZhdGFyfGVufDB8fDB8fHww",
        name: "Ali Khan",
    },
    {
        icon: "https://images.unsplash.com/photo-1654110455429-cf322b40a906?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YXZhdGFyfGVufDB8fDB8fHww",
        name: "Ahmed Raza",
    },
    {
        icon: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YXZhdGFyfGVufDB8fDB8fHww",
        name: "Fatima Noor",
    },
    {
        icon: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGF2YXRhcnxlbnwwfHwwfHx8MA%3D%3D",
        name: "Zain Malik",
    },
    {
        icon: "https://plus.unsplash.com/premium_photo-1670884441012-c5cf195c062a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGF2YXRhcnxlbnwwfHwwfHx8MA%3D%3D",
        name: "Ayesha Siddiqui",
    },
];