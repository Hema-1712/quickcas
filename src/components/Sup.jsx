import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Sup() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);

const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! 👋 How can I help you today?" }
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages([...messages, { from: "user", text: input }]);
    setInput("");

    // Simple auto-reply logic (can be expanded)
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: "Thanks for your message! Our support team will reply shortly." }
      ]);
    }, 1000);
  };



 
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

    <section className="container py-5">
      <div className="bg-warning shadow rounded p-4">
        <h2 className="text-center fw-bold mb-4">Help & Support</h2>
        <p className="text-center text-dark mb-4">
          Need help? Contact us through any of the options below.
        </p>

        <div className="row text-center">
          <div className="col-md-4 mb-3">
            <h5>📞 Phone Support</h5>
            <p className="text-dark">9442482810<br />Mon-Sat: 9 AM - 8 PM</p>
          </div>
          <div className="col-md-4 mb-3">
            <h5>📧 Email Support</h5>
            <p className="text-dark">support@quickcash.com<br />Response within 24 hrs</p>
          </div>
          <div className="col-md-4 mb-3">
            <h5>💬 WhatsApp Chat</h5>
            <p className="text-dark">9442462610<br />Instant Messaging</p>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-4">
          <h4 className="fw-bold">❓ Frequently Asked Questions</h4>

          <div className="accordion mt-3" id="faqAccordion">
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button className="accordion-button" data-bs-toggle="collapse" data-bs-target="#q1">
                  What types of checks do you cash?
                </button>
              </h2>
              <div id="q1" className="accordion-collapse collapse show">
                <div className="accordion-body">
                  We cash Payroll, Government, Tax Refunds, Insurance, and Business Checks.
                </div>
              </div>
            </div>

            <div className="accordion-item mt-2">
              <h2 className="accordion-header">
                <button className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#q2">
                  Do I need an appointment?
                </button>
              </h2>
              <div id="q2" className="accordion-collapse collapse">
                <div className="accordion-body">
                  No appointment needed — walk in anytime during working hours.
                </div>
              </div>
            </div>

            <div className="accordion-item mt-2">
              <h2 className="accordion-header">
                <button className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#q3">
                  What ID documents are required?
                </button>
              </h2>
              <div id="q3" className="accordion-collapse collapse">
                <div className="accordion-body">
                  Please bring a Government-issued ID like a Driver’s License, Passport, or State ID.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
 
  
      {/* Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="position-fixed"
        style={{
          bottom: "80px",
          right: "20px",
          backgroundColor: "#0d6efd",
          color: "white",
          padding: "12px 15px",
          borderRadius: "50%",
          fontSize: "22px",
          border: "none",
          boxShadow: "0 0 10px rgba(0,0,0,0.2)",
          cursor: "pointer",
        }}
      >
        💬
      </button>

      {/* Chat Box */}
      {isOpen && (
        <div
          className="position-fixed border rounded shadow bg-white"
          style={{
            bottom: "140px",
            right: "20px",
            width: "320px",
            height: "380px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Header */}
          <div className="bg-primary text-white p-2 d-flex justify-content-between align-items-center">
            <strong>Support Chat</strong>
            <button
              className="btn-close btn-close-white"
              onClick={() => setIsOpen(false)}
            ></button>
          </div>

          {/* Messages Area */}
          <div
            className="flex-grow-1 p-2 overflow-auto"
            style={{ backgroundColor: "#f8f9fa" }}
          >
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`p-2 my-1 rounded ${
                  msg.from === "user" ? "bg-primary text-white text-end" : "bg-light"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Input Box */}
          <div className="p-2 d-flex border-top">
            <input
              type="text"
              className="form-control"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
            />
            <button className="btn btn-primary ms-2" onClick={sendMessage}>
              ➤
            </button>
          </div>
        </div>
      )}
  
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
  
  export default Sup;
  