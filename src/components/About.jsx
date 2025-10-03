import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import image from '../assets/images/a.jpg';
import aimage from '../assets/images/a1.jpg';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function About() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);


 
  return (
      <>
        {/* Navbar */}


   <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'beige' }}
  data-aos="fade-right"
>
  <div className="container-fluid">
    {/* Brand Logo + Text */}
    <Link className="navbar-brand text-black fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "8px" }}
      />
        QUICKCASH
    </Link>

    {/* Toggler */}
    <button
      className="navbar-toggler bg-white mx-2"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Menu Items */}
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-2">
          <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/shop" className="nav-link text-black d-flex align-items-center">Check Calculator</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/about" className="nav-link text-black d-flex align-items-center">About Us</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/contact" className="nav-link text-black d-flex align-items-center">Get in Touch</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/blog" className="nav-link text-black d-flex align-items-center">Services</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/sup" className="nav-link text-black d-flex align-items-center">Help & Support</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/signin" className="nav-link text-black d-flex align-items-center">Get Started</Link>
        </li>

        {/* Search Bar */}
        <li className="nav-item mx-2 mb-3">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        {/* Cart Icon */}
        <li className="nav-item mx-2 mb-3">
          <Link
            to="/cart"
            className="btn btn-warning fw-bold d-flex align-items-center"
            style={{ fontSize: "1.2rem" }}
          >
            🛒
          </Link>
        </li>

        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>

<div className="container mt-5 mb-5">
    <img src={aimage} className='img-fluid' alt="checkimage" style={{borderRadius:'12px'}}/>
</div>

    <section className="container py-5">
      <div className="row align-items-center bg-white shadow rounded p-4">
        {/* Left Text Content */}
        <div className="col-md-6">
          <h2 className="fw-bold">About Us</h2>
          <p className="text-muted mt-3">
            At <strong>QUICKCASH</strong>, we believe access to your own
            money should be <strong>fast, simple, and stress-free</strong>.
            Since 2015, we’ve helped thousands get the funds they need
            with transparency and respect.
          </p>

          <div className="d-flex gap-2 mt-3">
            <Link to="/blog" className="btn btn-primary">
              Our Services
            </Link>
            <Link to="/contact" className="btn btn-outline-secondary">
              Find a Location
            </Link>
          </div>

          {/* Feature Highlights */}
          <div className="row mt-4">
            <div className="col-4">
              <h6 className="fw-bold">⚡ Fast</h6>
              <small className="text-muted">Cash in minutes</small>
            </div>
            <div className="col-4">
              <h6 className="fw-bold">🔒 Secure</h6>
              <small className="text-muted">Trusted process</small>
            </div>
            <div className="col-4">
              <h6 className="fw-bold">✅ Transparent</h6>
              <small className="text-muted">No hidden fees</small>
            </div>
          </div>
        </div>

        {/* Right Image or Illustration */}
        <div className="col-md-6 text-center">
          <img
            src={image}
            alt="Customer Service"
            className="img-fluid rounded"
          />
        </div>
      </div>
    </section>
  
<section className="container py-5">
      <div className=" shadow rounded p-4">
        <h2 className="text-center text-light fw-bold mb-4">Our Vision & Mission</h2>

        <div className="row">
          {/* Vision */}
          <div className="col-md-6 mb-4">
            <div className="p-3  h-100">
              <h4 className="fw-bold text-light">🌟 Vision</h4>
              <p className="text-light mb-0">
                To become the most trusted and accessible financial service
                provider for everyday people — ensuring that no one is ever
                denied access to their own money due to long waits, banking
                barriers, or hidden fees.
              </p>
            </div>
          </div>

          {/* Mission */}
          <div className="col-md-6 mb-4">
            <div className="p-3 h-100">
              <h4 className="fw-bold text-light">🎯 Mission</h4>
              <p className="text-light">
                Our mission is to deliver fast, transparent, and
                customer-friendly financial services, including check cashing,
                money transfers, bill payments, and prepaid card solutions.
              </p>
              <ul className="list-unstyled text-light mb-0">
                <li>⚡ Speed & Convenience — Get your cash in minutes.</li>
                <li>✅ Transparency — No hidden fees or confusing terms.</li>
                <li>🤝 Community Support — Respectful and friendly service.</li>
                <li>🔒 Security — Every transaction protected and verified.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                             <div className="footer-links">
                              <h4>
                               QUICKCASH
                              </h4>

              <ul>
                 <li><a href="#">About Us</a></li>
              <li><a href="#" >Careers</a></li>
              <li><a href="#" >Blog</a></li>
              <li><a href="#" >Contact</a></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SHOP</h3>
              <ul>
                <li><a href="#" >All Products</a></li>
              <li><a href="#" >Categories</a></li>
              <li><a href="#" >Faqs</a></li>
              <li><a href="#" >Blog</a></li>
                            <li><a href="#" >Support</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
               <li><a href="#" >Help Center</a></li>
              <li><a href="#" >Privacy Policy</a></li>
              <li><a href="#" >Terms & Conditions</a></li>
                            <li><a href="#" >Quality Check</a></li>
              <li><a href="#" >Careers</a></li>

            </ul>

            </div>

            <div className="footer-links">
              <h4 className="text-white mb-3">Stay Updated</h4>
              <p className="mb-3">     Subscribe for the latest digital assets & offers.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" clasName="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p>QUICKCASH&copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default About;
  