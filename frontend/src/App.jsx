import React from 'react'
import Home from "./pages/Home"
import Signup from './pages/Signup'
import Login from './pages/Login'
import Navbar from './components/Navbar'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Footer from './ui/Footer'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Profile from "./pages/Profile"
import MyOrders from "./pages/MyOrder"

const router = createBrowserRouter([
  {
    path: '/',
    element: <><Navbar /><Home /><Footer /></>
  },
  {
    path: '/products',
    element: <><Navbar /><Product /><Footer /></>
  },
  {
    path: '/cart',
    element: <><Navbar /><Cart /><Footer /></>
  },
  {
    path: '/profile',
    element: <><Navbar /><Profile /><Footer /></>
  },
  {
    path: '/my-orders',
    element: <><Navbar /><MyOrders /><Footer /></>
  },
  {
    path: '/signup',
    element: <><Signup /></>
  },
  {
    path: '/login',
    element: <><Login /></>
  },
])

const App = () => {
  return <RouterProvider router={router} />
}

export default App
