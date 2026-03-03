import React from 'react';
import './Navbar.css'
import logo from '../../assets/logo.png'
import { useNavigate } from 'react-router-dom';


const Navbar = () => {
  const navigate =useNavigate();

  return (
    <div className='navbar'>
        <div className='navbar__main'>
            <img src={logo} alt='' className='logo' />
            <ul>
                <li>About</li>
                <li onClick={()=>{navigate('/movies')}}>All Movies</li>
            </ul>
        </div>
      
    </div>
  )
}

export default Navbar
