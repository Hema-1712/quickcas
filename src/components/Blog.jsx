import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Blog() {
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
<div className="container my-5">
      <h2 className="text-center text-light mb-4 fw-bold">Our Services</h2>
      <p className="text-center text-light mb-5">
        We provide fast, secure, and reliable financial services to meet your everyday needs.
      </p>

      <div className="row g-4">
        {/* Service 1 */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body text-center">
              <i className="bi bi-cash-coin display-4 text-primary"></i>
              <h5 className="card-title mt-3">Check Cashing</h5>
              <p className="card-text text-muted">
                Quick and hassle-free check cashing with minimal fees. Bring your payroll,
                government, or personal checks and get instant cash.
              </p>
            </div>
          </div>
        </div>

        {/* Service 2 */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body text-center">
              <i className="bi bi-credit-card-2-front display-4 text-success"></i>
              <h5 className="card-title mt-3">Money Transfer</h5>
              <p className="card-text text-muted">
                Send money locally and internationally with trusted partners like Western Union
                and MoneyGram — safe, fast, and reliable.
              </p>
            </div>
          </div>
        </div>

        {/* Service 3 */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body text-center">
              <i className="bi bi-wallet2 display-4 text-warning"></i>
              <h5 className="card-title mt-3">Bill Payments</h5>
              <p className="card-text text-muted">
                Pay your utility bills, mobile recharge, and other payments securely at one
                convenient location.
              </p>
            </div>
          </div>
        </div>

        {/* Service 4 */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body text-center">
              <i className="bi bi-gift display-4 text-danger"></i>
              <h5 className="card-title mt-3">Prepaid Cards</h5>
              <p className="card-text text-muted">
                Get reloadable prepaid debit cards for secure shopping, travel, and online
                transactions without hidden fees.
              </p>
            </div>
          </div>
        </div>

        {/* Service 5 */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body text-center">
              <i className="bi bi-coin display-4 text-info"></i>
              <h5 className="card-title mt-3">Currency Exchange</h5>
              <p className="card-text text-muted">
                Exchange major foreign currencies at competitive rates with complete transparency.
              </p>
            </div>
          </div>
        </div>

        {/* Service 6 */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body text-center">
              <i className="bi bi-building display-4 text-secondary"></i>
              <h5 className="card-title mt-3">Business Services</h5>
              <p className="card-text text-muted">
                Tailored financial services for small businesses — bulk check cashing,
                payroll solutions, and merchant bill pay.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

  <section id="testimonials" className="container py-5">
    <h2 className="text-center text-light fw-bold mb-4">What Our Customers Say</h2>
    <div className="row g-3">
      {[
        {name:"Asha K.", text:"Fast service, no hidden fees. Staff was very helpful."},
        {name:"Rahul M.", text:"Great location and clear pricing — recommended."},
        {name:"Lina P.", text:"I got my tax refund cashed in minutes. Very smooth."}
      ].map((t, i) => (
        <div key={i} className="col-md-4">
          <div className="card h-100">
            <div className="card-body">
              <p className="card-text">“{t.text}”</p>
              <p className="fw-bold mb-0">— {t.name}</p>
            </div>
          </div>
        </div>
      ))}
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
  
  export default Blog;
  