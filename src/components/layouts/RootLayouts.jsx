import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'

const RootLayouts = () => {
  return (
    <>
    <Navbar/>
    <Outlet/>
    <Footer/>
    </>
  )
}

export default RootLayouts