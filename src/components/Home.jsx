import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import icon1 from '../assets/images/a2.jpg';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Home() {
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


  
   


  <header id="home" className="py-5 mt-5 mb-5" style={{ background: "linear-gradient(90deg,#f8fafc,#fff)" }}>
    <div className="container">
      <div className="row align-items-center">
        <div className="col-md-6">
          <h1 className="display-5 fw-bold">Fast & Secure Check Cashing</h1>
          <p className="lead text-dark">
            No bank account required. Instant cash, transparent fees, friendly staff — trusted since 2010.
          </p>
          <div className="d-flex gap-2">
           <Link to="/blog" className="btn btn-primary">
                        Our Services
                      </Link>
                      <Link to="/contact" className="btn btn-outline-secondary">
                        Find a Location
                      </Link>
          </div>
        </div>
        <div className="col-md-6 text-center">
          <img
            src={icon1}
            alt="hero"
            className="img-fluid rounded"
          />
        </div>
      </div>
    </div>
  </header>





  <section id="services" className="container py-5">
    <h2 className="text-center text-light fw-bold mb-4">Our Services</h2>
    <p className="text-center text-light mb-4">Fast, secure, and reliable financial services.</p>

    <div className="row g-4">
      {[
        {title:"Check Cashing", desc:"Payroll, government, tax refunds, insurance & more."},
        {title:"Money Transfer", desc:"Send money locally & internationally via trusted partners."},
        {title:"Bill Payments", desc:"Utility, rent, mobile recharge — quick and safe."},
        {title:"Prepaid Cards", desc:"Reloadable cards for shopping and travel."},
        {title:"Currency Exchange", desc:"Competitive rates on major currencies."},
        {title:"Business Services", desc:"Bulk check cashing, payroll solutions for SMBs."},
      ].map((s, i) => (
        <div key={i} className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">{s.title}</h5>
              <p className="card-text text-muted">{s.desc}</p>
              <a href="#contact" className="btn btn-sm btn-primary">Get Started</a>
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>



  <section id="howitworks" className="container py-5">
    <h2 className="text-center text-light fw-bold mb-4">How It Works</h2>
    <div className="row text-center">
      {[
        {step: "Bring Your Check", desc: "Payroll, government, insurance or personal checks."},
        {step: "Verify Identity", desc: "Valid government-issued photo ID required."},
        {step: "Receive Cash", desc: "Get funds instantly — no waiting."}
      ].map((s, i) => (
        <div key={i} className="col-md-4">
          <div className="p-4 border rounded h-100">
            <h5 className="fw-bold text-light">{s.step}</h5>
            <p className="text-light">{s.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </section>

 <section className="container py-5">
  <h2 className="text-center text-light fw-bold mb-4">What Our Customers Say</h2>
  <div className="row g-4">
    <div className="col-md-4">
      <div className="p-4 shadow rounded bg-white h-100">
        <p>"Quick and reliable check cashing! Highly recommended."</p>
        <h6 className="fw-bold">— John D.</h6>
      </div>
    </div>
    <div className="col-md-4">
      <div className="p-4 shadow rounded bg-white h-100">
        <p>"Currency conversion was easy and rates were fair."</p>
        <h6 className="fw-bold">— Sarah M.</h6>
      </div>
    </div>
    <div className="col-md-4">
      <div className="p-4 shadow rounded bg-white h-100">
        <p>"Love the calculators — helps me know exactly what I receive."</p>
        <h6 className="fw-bold">— Ahmed K.</h6>
      </div>
    </div>
  </div>
</section>



  <section id="locations" className="container py-5">
    <h2 className="text-center text-light  fw-bold mb-4">Our Locations</h2>
    <p className="text-center text-light mb-4">Find a branch near you — walk-ins welcome.</p>

    <div className="row g-4">
      <div className="col-md-6">
        <div className="p-3 border rounded h-100">
          <h5 className="fw-bold text-light">Downtown Branch</h5>
          <p className="text-light mb-1">123 Finance Street, Money City</p>
          <p className="text-light">Mon-Sat: 9:00 AM - 8:00 PM</p>
        </div>
      </div>

      <div className="col-md-6">
        <div className="p-3 border rounded h-100">
          <h5 className="fw-bold text-light">Uptown Branch</h5>
          <p className="text-light mb-1">45 Commerce Ave, Market Town</p>
          <p className="text-light">Mon-Sat: 10:00 AM - 7:00 PM</p>
        </div>
      </div>
    </div>

    <div className="mt-4">
      <iframe
        title="map"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.725218768702!2d-122.41941518531856!3d37.774929779759075!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c3a25a7cb%3A0x2486d8df2a6e9a19!2sSan%20Francisco!5e0!3m2!1sen!2sus!4v1607056258114!5m2!1sen!2sus"
        width="100%"
        height="300"
        style={{ border: 0 }}
        loading="lazy"
      />
    </div>
  </section>



  <section id="blog" className="container py-5">
    <h2 className="text-center text-light fw-bold mb-4">Articles & Tips</h2>
    <div className="row g-4">
      {[
        {title:"How to Cash a Check Without a Bank Account", excerpt:"Practical steps and what ID you need."},
        {title:"Understanding Check Cashing Fees", excerpt:"How fees are calculated & ways to save."},
        {title:"Protecting Yourself from Check Fraud", excerpt:"Simple tips to keep your money safe."},
      ].map((b,i) => (
        <div key={i} className="col-md-4">
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">{b.title}</h5>
              <p className="card-text text-dark">{b.excerpt}</p>
              <a className="btn btn-sm btn-outline-primary" href="#blog">Read</a>
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>


/* ----------------------
   FAQ
   ---------------------- */

  <section id="help" className="container py-5">
    <h2 className="text-center text-light fw-bold mb-4">Help & Support / FAQ</h2>

    <div className="accordion" id="faqAccordion">
      {[
        {q:"What checks do you cash?", a:"Payroll, government, tax refunds, insurance, and business checks."},
        {q:"Do I need an appointment?", a:"No. Walk-ins are welcome during business hours."},
        {q:"What ID is required?", a:"A valid government-issued photo ID (Driver's license, Passport)."}
      ].map((f, i) => (
        <div className="accordion-item" key={i}>
          <h2 className="accordion-header">
            <button className={`accordion-button ${i!==0?"collapsed":""}`} type="button" data-bs-toggle="collapse" data-bs-target={`#faq${i}`}>
              {f.q}
            </button>
          </h2>
          <div id={`faq${i}`} className={`accordion-collapse collapse ${i===0?"show":""}`} data-bs-parent="#faqAccordion">
            <div className="accordion-body">{f.a}</div>
          </div>
        </div>
      ))}
    </div>
  </section>



 

  <section id="policy" className="container py-5">
    <h3 className="fw-bold text-light">Privacy & Terms</h3>
    <p className="text-light">
      We respect your privacy. Personal information is used only to process transactions and provide services.
      By using our services you agree to our terms. (Add full legal text on a real site.)
    </p>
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
  
  export default Home;
  