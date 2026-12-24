import React from 'react'
import { Link } from 'react-router'

function Navbar() {
  return (
    <ul className='flex'>
        <li className='ml-3'><Link to="/home">Home</Link></li>
        <li className='ml-3'><Link to="/about">About</Link></li>
        <li className='ml-3'><Link to="/contact">Contact</Link></li>
        <li className='ml-3'><Link to="/login">Login</Link></li>
        <li className='ml-3'><Link to="/register">Register</Link></li>
      </ul>
  )
}

export default Navbar