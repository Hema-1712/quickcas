import React, { useEffect, useState } from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function Shop() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  // --- Check Cashing Calculator ---
  const [checkAmount, setCheckAmount] = useState("");
  const [checkResult, setCheckResult] = useState(null);

  const calculateCheck = () => {
    const amt = parseFloat(checkAmount);
    if (isNaN(amt) || amt <= 0) return alert("Enter a valid check amount!");

    const payrollFee = amt * 0.02;
    const personalFee = amt * 0.05;
    const flatFee = 5.0;

    setCheckResult({
      payroll: { fee: payrollFee.toFixed(2), net: (amt - payrollFee).toFixed(2) },
      personal: { fee: personalFee.toFixed(2), net: (amt - personalFee).toFixed(2) },
      flat: { fee: flatFee.toFixed(2), net: (amt - flatFee).toFixed(2) },
    });
  };

  // --- Currency Converter ---
  const [currencyAmount, setCurrencyAmount] = useState("");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EUR");
  const [currencyResult, setCurrencyResult] = useState(null);

  const rates = {
    USD: { EUR: 0.92, GBP: 0.81, INR: 83.5, AED: 3.67 },
    EUR: { USD: 1.09, GBP: 0.88, INR: 90.5, AED: 4.0 },
  };

  const convertCurrency = () => {
    if (!rates[from] || !rates[from][to]) {
      alert("Conversion rate not available.");
      return;
    }
    const value = parseFloat(currencyAmount) * rates[from][to];
    setCurrencyResult(value.toFixed(2));
  };

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg px-4 shadow-sm" style={{ backgroundColor: 'beige' }} data-aos="fade-right">
        <div className="container-fluid">
          <Link className="navbar-brand text-black fw-bold d-flex align-items-center" to="/">
            <img src={icon} alt="logo" className="img-fluid me-2" style={{ width: "45px", height: "45px", borderRadius: "8px" }} />
            QUICKCASH
          </Link>
          <button className="navbar-toggler bg-white mx-2" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav align-items-lg-center">
              <li className="nav-item mx-2"><Link to="/" className="nav-link text-black">Home</Link></li>
              <li className="nav-item mx-2"><Link to="/shop" className="nav-link text-black">Check Calculator</Link></li>
              <li className="nav-item mx-2"><Link to="/about" className="nav-link text-black">About Us</Link></li>
              <li className="nav-item mx-2"><Link to="/contact" className="nav-link text-black">Get in Touch</Link></li>
              <li className="nav-item mx-2"><Link to="/blog" className="nav-link text-black">Services</Link></li>
              <li className="nav-item mx-2"><Link to="/sup" className="nav-link text-black">Help & Support</Link></li>
              <li className="nav-item mx-2"><Link to="/signin" className="nav-link text-black">Get Started</Link></li>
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

      {/* Check Cashing Calculator */}
      <section className="container py-5">
        <div className="p-4 shadow rounded bg-white" style={{ maxWidth: 500, margin: "auto" }}>
          <h2 className="text-center fw-bold mb-3">Check Cashing Calculator</h2>
          <input
            type="number"
            className="form-control mb-3"
            placeholder="Enter amount"
            value={checkAmount}
            onChange={(e) => setCheckAmount(e.target.value)}
          />
          <button className="btn btn-primary w-100" onClick={calculateCheck}>Calculate</button>
          {checkResult && (
            <table className="table table-bordered text-center mt-4">
              <thead className="table-light">
                <tr>
                  <th>Check Type</th>
                  <th>Fee ($)</th>
                  <th>You Receive ($)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Payroll / Government (2%)</td><td>{checkResult.payroll.fee}</td><td>{checkResult.payroll.net}</td></tr>
                <tr><td>Personal Check (5%)</td><td>{checkResult.personal.fee}</td><td>{checkResult.personal.net}</td></tr>
                <tr><td>Flat Fee ($5)</td><td>{checkResult.flat.fee}</td><td>{checkResult.flat.net}</td></tr>
              </tbody>
            </table>
          )}
        </div>
      </section>
<section className="container py-5">
  <h2 className="text-center text-light fw-bold mb-4">How It Works</h2>
  <div className="row g-4 text-center">
    <div className="col-md-4">
      <div className="p-4 shadow rounded bg-white h-100">
        <h5>1. Enter Your Amount</h5>
        <p>Type in your check amount or currency to calculate fees and conversion.</p>
      </div>
    </div>
    <div className="col-md-4">
      <div className="p-4 shadow rounded bg-white h-100">
        <h5>2. Choose Your Service</h5>
        <p>Select between check cashing options or currency conversion.</p>
      </div>
    </div>
    <div className="col-md-4">
      <div className="p-4 shadow rounded bg-white h-100">
        <h5>3. Receive Funds</h5>
        <p>Instantly get the net amount after fees or converted currency.</p>
      </div>
    </div>
  </div>
</section>

      {/* Currency Converter */}
      <section className="container py-5">
        <div className="p-4 shadow rounded bg-white" style={{ maxWidth: 400, margin: "auto" }}>
          <h3 className="fw-bold text-center mb-3">Currency Converter</h3>
          <input
            type="number"
            className="form-control mb-3"
            placeholder="Enter amount"
            value={currencyAmount}
            onChange={(e) => setCurrencyAmount(e.target.value)}
          />
          <div className="d-flex gap-2 mb-3">
            <select className="form-select" value={from} onChange={(e) => setFrom(e.target.value)}>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
            </select>
            <select className="form-select" value={to} onChange={(e) => setTo(e.target.value)}>
              <option value="EUR">EUR</option>
              <option value="USD">USD</option>
            </select>
          </div>
          <button className="btn btn-primary w-100" onClick={convertCurrency}>Convert</button>
          {currencyResult && <div className="alert alert-success mt-3">Converted Amount: {currencyResult} {to}</div>}
        </div>
      </section>

<section className="container py-5">
  <h2 className="text-center text-light fw-bold mb-4">Tips & Resources</h2>
  <ul className="list-group list-group-flush">
    <li className="list-group-item">💡 Always verify the check before cashing.</li>
    <li className="list-group-item">💡 Compare conversion rates before exchanging large sums.</li>
    <li className="list-group-item">💡 Keep your receipt for reference.</li>
    <li className="list-group-item">💡 Avoid cashing checks with unclear payee information.</li>
  </ul>
</section>

      <section className="container py-5">
  <h2 className="text-center text-light fw-bold mb-4">Pros & Cons</h2>
  <div className="row g-4">
    <div className="col-md-6">
      <div className="p-4 shadow rounded bg-white h-100">
        <h4 className="text-success fw-bold">Pros</h4>
        <ul className="list-unstyled mt-3">
          <li>✅ Fast and convenient cash access</li>
          <li>✅ Transparent fees with multiple options</li>
          <li>✅ Supports major currencies</li>
          <li>✅ Easy-to-use calculators</li>
        </ul>
      </div>
    </div>
    <div className="col-md-6">
      <div className="p-4 shadow rounded bg-white h-100">
        <h4 className="text-danger fw-bold">Cons</h4>
        <ul className="list-unstyled mt-3">
          <li>❌ Fees may be higher than bank alternatives for large amounts</li>
          <li>❌ Exchange rates may vary slightly from market rates</li>
          <li>❌ Some services require ID verification</li>
          <li>❌ Not all currencies may be available at all times</li>
        </ul>
      </div>
    </div>
  </div>
</section>
<section className="container py-5">
  <h2 className="text-center  text-light fw-bold mb-4">Frequently Asked Questions</h2>
  <div className="accordion" id="faqAccordion">
    <div className="accordion-item">
      <h2 className="accordion-header" id="headingOne">
        <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne">
          What types of checks can I cash?
        </button>
      </h2>
      <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
        <div className="accordion-body">Payroll, government, personal checks, and more.</div>
      </div>
    </div>
    <div className="accordion-item">
      <h2 className="accordion-header" id="headingTwo">
        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo">
          Which currencies can I convert?
        </button>
      </h2>
      <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div className="accordion-body">USD, EUR, GBP, INR, AED, and other major currencies.</div>
      </div>
    </div>
    <div className="accordion-item">
      <h2 className="accordion-header" id="headingThree">
        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree">
          Are there hidden fees?
        </button>
      </h2>
      <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
        <div className="accordion-body">No, all fees are displayed upfront in the calculator.</div>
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

export default Shop;
