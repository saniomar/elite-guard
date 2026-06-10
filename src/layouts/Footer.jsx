import React from 'react'
import "../styles/footer.css"
import { NavLink } from 'react-router-dom'
import { FaFacebook, FaInstagram, FaLinkedin, FaTiktok, FaYoutube } from "react-icons/fa";
import { FaXTwitter, FaThreads } from "react-icons/fa6";
import { MdAddIcCall } from "react-icons/md";
import { MdOutlineEmail } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import { BsWhatsapp } from "react-icons/bs";

const Footer = () => {

  const dateYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="row">
            <div className="col-lg-3">
              <img className='footer_logo' src="/images/white-logo.png" alt="" />
              <p>We don’t just apply films or coatings — we engineer results. Every project begins with understanding your lifestyle, your vehicle, and your expectations.</p>

              <NavLink to="/about-us" className="btn footer_btn">Read More</NavLink>
            </div>

            <div className="col-lg-3">
              <h3 className="footer-title">Quick Links</h3>
              <ul className="footer-list">
                <li><NavLink to="/" className="footer-link">Home</NavLink></li>
                <li><NavLink to="/faq" className="footer-link">FAQ</NavLink></li>
                <li><NavLink to="/about-us" className="footer-link">About US</NavLink></li>
                <li><NavLink to="/blogs" className="footer-link">Blogs</NavLink></li>
                <li><NavLink to="/contact-us" className="footer-link">Contact Us</NavLink></li>
                <li><NavLink to="/privacy-policy" className="footer-link">Privacy Policy</NavLink></li>
              </ul>
            </div>

            <div className="col-lg-3">
              <h3 className="footer-title">Popular Services</h3>
              <ul className="footer-list">
                <li><NavLink to="/services/Car Window Tinting" className="footer-link">Car Window Tinting</NavLink></li>
                <li><NavLink to="/services/Home Window Tinting" className="footer-link">Home Window Tinting</NavLink></li>
                <li><NavLink to="/services/Office Window Tinting" className="footer-link">Office Window Tinting</NavLink></li>
                <li><NavLink to="/services/Surface Paint Protection Film" className="footer-link">UV Protection Film</NavLink></li>
                <li><NavLink to="/services/Surface Paint Protection Film" className="footer-link">Heat Reduction Film</NavLink></li>
                <li><NavLink to="/services/Surface Paint Protection Film" className="footer-link">Elevator Panel Protection Film</NavLink></li>
              </ul>
            </div>

            <div className="col-lg-3">
              <h3 className="footer-title">Contact Us</h3>
              <ul className="footer-contact-list">
                <li>
                  <NavLink to="tel:+971564911220" className="footer-link">
                    <span className="icon"><MdAddIcCall size={25} /></span> +971564911220
                  </NavLink>
                </li>
                <li>
                  <NavLink to="mailto:eliteguardcarcare@gmail.com" className="footer-link">
                    <span className="icon"><MdOutlineEmail size={25} /></span> eliteguardcarcare@gmail.com
                  </NavLink>
                </li>
                <li><span><IoLocationOutline size={25} /> DIP 2, Dubai - Street 30 - Dubai Investment Park Second - Dubai</span></li>
              </ul>
              
              <div className='footer_social_media'>
                <h3 className="footer-title">Social Media</h3>
                <ul>
                  <li><NavLink to="https://www.facebook.com/eliteguardcarcare"><FaFacebook size={20} /></NavLink></li>
                  <li><NavLink to="https://www.instagram.com/eliteguardcar"><FaInstagram size={20} /></NavLink></li>
                  <li><NavLink to="https://x.com/eliteguardcar"><FaXTwitter size={20} /></NavLink></li>
                  <li><NavLink to="https://www.linkedin.com/company/elite-guard-auto-accessories-fitting-llc"><FaLinkedin size={20} /></NavLink></li>
                  <li><NavLink to="https://www.tiktok.com/@eliteguardcarcare"><FaTiktok  size={20} /></NavLink></li>
                  <li><NavLink to="https://www.threads.com/@eliteguardcar"><FaThreads  size={20} /></NavLink></li>
                  <li><NavLink to="https://www.youtube.com/@eliteguardcarcare"><FaYoutube  size={20} /></NavLink></li>
                </ul>
              </div>

            </div>

          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            © {dateYear} Elite Guard Auto Accessories Fittings LLC. All rights reserved.<br />
            Proudly serving DIP 2, Dubai - Street 30 - Dubai Investment Park Second - Dubai
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer