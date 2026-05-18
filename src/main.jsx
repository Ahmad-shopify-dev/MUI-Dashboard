import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import Dashboard from './pages/Dashboard.jsx'
import Products from './pages/Products.jsx'
import Customers from './pages/Customers.jsx'
import { Shop } from '@mui/icons-material'
import Income from './pages/Income.jsx'
import Promote from './pages/Promote.jsx'


const clientRouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Dashboard />
      },
      {
        path: "products",
        element: <Products />
      },
      {
        path: 'customers',
        element: <Customers />
      },
      {
        path: 'shop',
        element: <Shop />
      },
      {
        path: 'income',
        element: <Income />
      },
      {
        path: 'promote',
        element: <Promote />
      }
    ]
  }
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={clientRouter} /> 
  </StrictMode>,
)
