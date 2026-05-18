import { useState } from 'react'
import './App.css'
import { Box, Container, CssBaseline, Grid } from '@mui/material'
import MenuBar from './components/MenuBar'
import { Outlet } from 'react-router'

function App() {

  return (
    <>
      <CssBaseline />
      <Box sx={{ display: 'flex' }}>
        <MenuBar />
        <Box sx={{ flexGrow: 1, p: 2, }}>
          <Outlet />
        </Box>
      </Box>
    </>
  )
}

export default App
