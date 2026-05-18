import styled from '@emotion/styled'
import { PersonOutlineOutlined, ArrowDownwardOutlined, FolderOutlined, ArrowForwardIosOutlined, ArrowUpwardOutlined } from '@mui/icons-material';
import { Autocomplete, TextField, Paper, Stack, Typography, Box, Chip, AvatarGroup, Avatar, Button } from '@mui/material'
import React from 'react'


import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const labels = ['January', 'February', 'March', 'April', 'May', 'June', 'July'];

export const options = {
    responsive: true,
    plugins: {
        legend: {
            position: 'top',
        },
        title: {
            display: true,
            text: 'Chart.js Bar Chart',
        },
    },
};

export const data = {
    labels,
    datasets: [
        {
            label: 'Dataset 1',
            data: labels.map(() => Math.floor(Math.random() * 1000)),
            backgroundColor: 'rgba(255, 99, 132, 0.5)',
        },
        {
            label: 'Dataset 2',
            data: labels.map(() => Math.floor(Math.random() * 1000)),
            backgroundColor: 'rgba(53, 162, 235, 0.5)',
        },
    ],
};


const CustomAutocomplete = styled(Autocomplete)(() => (
    {
        '& .MuiInputBase-root': {
            borderRadius: '50px'
        }
    }
));



function ProductView() {
  return (
      <Paper sx={{ backgroundColor: '#fff', borderRadius: '20px', padding: '1.5rem', boxShadow: 'none', marginTop: '1rem' }}>
          <Stack direction={'row'} sx={{ alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <Typography variant='h6'>Product View</Typography>
              <CustomAutocomplete
                value={weeklyReports[0]}
                disablePortal
                options={weeklyReports}
                sx={{ width: 300 }}
                renderInput={(params) => <TextField {...params} />}
              />
          </Stack>
        <Stack>
              <Bar options={options} data={data} />

        </Stack>
      </Paper>
  )
}

export default ProductView


const weeklyReports = ["Last Week", "First Week", "Second Week", "Third Week", "Last Month"];