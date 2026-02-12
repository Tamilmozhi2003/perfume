import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image18 from '../assets/images/img1.jpg';
import image19 from '../assets/images/insta1.jpg';
import image20 from '../assets/images/insta2.jpg';
import image21 from '../assets/images/insta3.jpg';
import image22 from '../assets/images/insta4.jpg';

function Contact() {
  return (
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'lightskyblue' }}
      
      >
        <div className="container-fluid">
          {/* Brand Logo + Text */}
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              loading="eager"
              style={{ width: "45px", height: "45px", borderRadius: "8px" }}
            />
         PERFUME DIARY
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
                <Link to="/Products" className="nav-link text-black d-flex align-items-center">products</Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/About" className="nav-link text-black d-flex align-items-center">About</Link>
              </li>
              
              <li className="nav-item mx-2">
                <Link to="/Contact" className="nav-link text-black d-flex align-items-center">Contact</Link>
              </li>
               
      
              <li className="nav-item mx-2 px-2">
                <form className="d-flex" role="search">
                  <input
                    className="form-control"
                    type="search"
                    placeholder="Search..."
                    aria-label="Search"
                  />
                 
                </form>
              
      </li>
      <li className="nav-item mx-2 py-2">
          <a href="tel:+919488748528" className="btn btn-success">
            📞 Call Us: +91 9488748528
          </a>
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
      <h2 className="mt-2">Contact</h2>
      <p className="fw-bold">We’re here to help you smell amazing.Talk to our fragrance experts today.Your scent journey starts with a hello.</p>
      <div className="mt-3 mb-3">
  < img src={image18} className="d-block w-100" alt="lamp"/>
         </div>

<div className="container my-5">
  <div className="row align-items-center g-4">

    {/* Left: Get in Touch */}
    <div className="col-12 col-md-6">
      <h2 className="fw-bold mb-3">Get in Touch 💬</h2>
      <p className="text-muted mb-3">
         Have a question about our perfumes or need help choosing the perfect scent?  
          Our team is here to guide you with friendly support and quick responses.  
      </p>

      <ul className="list-unstyled">
        <li className="mb-2">📍 <strong>Address:</strong> Chennai, India</li>
        <li className="mb-2">📞 <strong>Phone:</strong> +91 76887 48528</li>
        <li className="mb-2">✉️ <strong>Email:</strong> support@yourperfume.com</li>
        <li className="mb-2">⏰ <strong>Hours:</strong> Mon – Sat, 10 AM – 7 PM</li>
      </ul>

      <p className="small text-muted">
        Follow us on Instagram for new launches.
      </p>
    </div>

    {/* Right: Contact Form */}
    <div className="col-12 col-md-6">
      <div className="card border-0 shadow-sm p-4">
        <h5 className="fw-bold mb-3">Send Us a Message</h5>

        <form>
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input type="text" className="form-control" placeholder="Enter your name" required />
          </div>

          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input type="email" className="form-control" placeholder="Enter your email" required />
          </div>

          <div className="mb-3">
            <label className="form-label">Message</label>
            <textarea className="form-control" rows="4" placeholder="Write your message..." required></textarea>
          </div>

          <button type="submit" className="btn btn-dark w-100 rounded-pill">
            Submit Message
          </button>
        </form>
      </div>
    </div>

  </div>
</div>
<section class="container my-5">

  <h4 class="text-center mb-4 fw-bold">Every drop tells a story 💫</h4>

  <div class="row g-3 justify-content-center">

   
    <div class="col-6 col-sm-4 col-md-3" data-aos="flip-left">
      <img src={image19} class="img-fluid rounded" alt="Instagram 1"/>
    </div>


    <div class="col-6 col-sm-4 col-md-3" data-aos="flip-left">
      <img src={image20} class="img-fluid rounded" alt="Instagram 2"/>
    </div>

    
    <div class="col-6 col-sm-4 col-md-3" data-aos="flip-left">
      <img src={image21} class="img-fluid rounded" alt="Instagram 3"/>
    </div>

    
    <div class="col-6 col-sm-4 col-md-3" data-aos="flip-left">
      <img src={image22} class="img-fluid rounded" alt="Instagram 4"/>
    </div>

  </div>
</section>

<footer class="footer-section mt-5">
  <div class="container py-5">
    <div class="row text-white">

      
      <div class="col-md-3 col-12 mb-4">
        <h4 class="fw-bold"></h4>
        <p class="small">
          Find your signature scent Luxury scents for everyday vibes 🌸
        </p>
      </div>

    
      <div class="col-md-3 col-6 mb-4">
        <h5 class="fw-semibold">Navigation</h5>
        <ul class="list-unstyled footer-links">
          <li><a href="#">Home</a></li>
          <li><a href="#">product</a></li>
          <li><a href="#">about</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </div>

    
      <div class="col-md-3 col-6 mb-4">
        <h5 class="fw-semibold">Information</h5>
        <ul class="list-unstyled footer-info">
          <li>📞 +91 98765 43210</li>
          <li>✉️ perfume@example.com</li>
          <li>📍 Chennai, India</li>
        </ul>
      </div>

    
      <div class="col-md-3 col-12 mb-4">
        <h5 class="fw-semibold">Opening Hours</h5>
        <ul class="list-unstyled footer-hours">
          <li>Mon - Thu: 9:00 - 21:00</li>
          <li>Fri: 8:00 - 21:00</li>
          <li>Sat: 9:30 - 15:00</li>
          <li>Sun: Closed</li>
        </ul>
      </div>

    </div>

    

    <div class="row align-items-center text-center">
      <div class="col-md-6 mb-3 mb-md-0 text-white small">
        © 2026 All rights reserved | Designed by YourBrand
      </div>

      <div class="col-md-6">
        <div class="social-icons">
          <a href="#"><i class="bi bi-facebook"></i></a>
          <a href="#"><i class="bi bi-twitter"></i></a>
          <a href="#"><i class="bi bi-instagram"></i></a>
          <a href="#"><i class="bi bi-linkedin"></i></a>
        </div>
      </div>
    </div>

  </div>
</footer>


      </>
  );
}

export default Contact;