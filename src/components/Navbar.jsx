import React from 'react'

import { Link } from 'react-router-dom'

import '../styles/Navbar.css'

function Navbar() {

  return (

    <div className='navbar'>

      <h1>Dream Store</h1>

      <div className='nav-links'>

        <Link to='/'>Home</Link>

        <Link to='/about'>About</Link>

        <Link to='/contact'>Contact</Link>

        <Link to='/product'>Products</Link>

      </div>

    </div>

  )

}

export default Navbar