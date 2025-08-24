import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='navbar' >
      <Link to={'/'} style={{color:'white',textDecoration:'none'}}>Home</Link>
      <Link to={'/Login'} style={{color:'white' , textDecoration:'none'}}>Login</Link>
      <Link to={'/Signup'} style={{color:'white', textDecoration:'none'}} >Signup</Link>
    </div>
  )
}

export default Navbar