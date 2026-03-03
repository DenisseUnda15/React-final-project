import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebook, faInstagram, faTiktok } from '@fortawesome/free-brands-svg-icons'

import './Footer.css'

const Footer = () => {
  return (
    <div className="footer" >
      <ul>
        <li>Terms of Use</li>
        <li>Corporate Information</li>
        <li>Contact Us</li>
      </ul>
      <div className="footer-icons" >
        <p className="footer__info"> Follow us on: 
        <FontAwesomeIcon icon={faInstagram} />
        <FontAwesomeIcon icon={faFacebook} />
        <FontAwesomeIcon icon={faTiktok} /></p>
      </div>      
      <p className='copyright-text'>© 2001-2011 Warner Bros Corp. </p>
    </div>
  )
}

export default Footer
