import React from 'react'
import './Home.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import Footer from '../../components/Footer/Footer'
import Navbar from '../../components/Navbar/Navbar'

const Home = () => {
  return (
    <div className="home">
      <Navbar />
      <div className='home__main'>
       <div className="home__main-search">
        <input className='input' type='text' placeholder="Movie name" />
        <button className='home-btn'><FontAwesomeIcon icon={faSearch} />Search </button>
        </div>

    </div>
    <Footer />
    </div>
  )
}

export default Home
