import React from 'react'

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Paper from "@mui/material/Paper"
import { Chip, Divider, Stack } from '@mui/material';
import CardMedia from '@mui/material/CardMedia';

function Comments() {
  return (
      <Paper sx={{ backgroundColor: '#fff', borderRadius: '20px', padding: '.5rem 1rem', boxShadow: 'none', marginBottom: '1rem' }}>
          <Typography variant='h6' gutterBottom>Popular Products</Typography>

          <Stack spacing={2} direction='column'>
              {
                  comments && comments.map(comment => (
                      <Card sx={{ boxShadow: 'none', display: 'flex', alignItems: 'start', gap: '10px' }} >
                          <CardMedia
                              component="img"
                              alt={comment.title}
                              height="100"
                              width="100"
                              sx={{
                                  width: "50px",
                                  height: "50px",
                                  borderRadius: '50%',
                                  flex: '0 0 50px',
                              }}
                              image={comment.icon}
                          />
                          <CardContent component='div' sx={{ padding: '0px' }}>
                              <Typography variant='body' sx={{ color: 'text.secondary' }}>
                                  <strong>{comment.name}</strong> on <strong>{comment.title}</strong>
                              </Typography>
                              <Typography sx={{ marginBottom: '10px' }} variant='body2' gutterBottom>
                                {comment.time}
                              </Typography>
                              <Typography variant='body'>
                                {comment.comment}
                              </Typography>
                          </CardContent>
                      </Card>
                  ))
              }
          </Stack>
      </Paper>
  )
}

export default Comments


const comments = [
    {
        icon: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXZhdGFyfGVufDB8fDB8fHww",
        name: "Ali Khan",
        title: "Wireless Headphones",
        comment: "The Special product designed with care and something.",
        time: "09:00 AM"
    },
    {
        icon: "https://images.unsplash.com/photo-1654110455429-cf322b40a906?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YXZhdGFyfGVufDB8fDB8fHww",
        name: "Ahmed Raza",
        title: "Gaming Mouse",
        comment: "I love this one from the heart and its fantastic.",
        time: "03:15 AM"
    },
    {
        icon: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YXZhdGFyfGVufDB8fDB8fHww",
        name: "Fatima Noor",
        title: "Mechanical Keyboard",
        comment: "This keyboard is smootha nd easy to work with.",
        time: "06:00 PM"
    },
];
