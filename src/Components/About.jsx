import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image17 from '../assets/images/about.jpg';


function About() {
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

      <h2 className="text-center fw-bold mb-4 mt-2">About</h2>
<div class="container my-5">
  <div class="row align-items-center g-4">

   
    <div class="col-md-6"data-aos="flip-left">
      <img 
        src={image17}
        class="img-fluid rounded-4 shadow" 
        alt="Lamp Lights About"/>
    </div>

   
    <div class="col-md-6">
      <h1 class="fw-bold">About Crafting Timeless Fragrances</h1>
      <p class="text-muted">
         We create premium perfumes designed to match every mood and moment.  
          Our fragrances blend fresh florals, warm woods, rich oud, and soft musks for a long-lasting experience.  
      </p>

      <p>
        We craft premium perfumes designed to match every mood and moment.
Our fragrances blend fresh florals, warm woods, rich oud, and soft musks for a long-lasting experience.
      </p>

      <p>
       Each scent is carefully created using high-quality ingredients and modern formulations.
We believe perfume is more than a fragrance — it’s your personal signature.
From daily freshness to special occasions, our collection fits every style.
Experience luxury scents at affordable prices, made for everyone.
      </p>

      

      <Link to="/products" class="btn btn-success">Explore Our Collection</Link>
    </div>

  </div>
</div>
<div className="row g-3 justify-content-center">


<section className="py-5 bg-light">
  <div className="container">
    <h3 className="text-center fw-bold mb-4">Our Services</h3>

    <div className="row g-4 justify-content-center">

      <div className="col-6 col-md-4">
        <div className="card h-100 text-center p-3 border-0 shadow-sm">
          <div className="fs-1">🌿</div>
          <h6 className="fw-bold mt-2">Personal Scent Finder</h6>
          <p className="small text-muted">
            Find perfumes that perfectly match your mood and style.
          </p>
        </div>
      </div>

      <div className="col-6 col-md-4">
        <div className="card h-100 text-center p-3 border-0 shadow-sm">
          <div className="fs-1">🧪</div>
          <h6 className="fw-bold mt-2">Custom Fragrance</h6>
          <p className="small text-muted">
            Create your own signature scent with expert guidance.
          </p>
        </div>
      </div>

      <div className="col-6 col-md-4">
        <div className="card h-100 text-center p-3 border-0 shadow-sm">
          <div className="fs-1">🎁</div>
          <h6 className="fw-bold mt-2">Gift Packing</h6>
          <p className="small text-muted">
            Premium gift wrapping for your special occasions.
          </p>
        </div>
      </div>

      <div className="col-6 col-md-4">
        <div className="card h-100 text-center p-3 border-0 shadow-sm">
          <div className="fs-1">🚚</div>
          <h6 className="fw-bold mt-2">Fast Delivery</h6>
          <p className="small text-muted">
            Quick and safe doorstep delivery across all locations.
          </p>
        </div>
      </div>

      <div className="col-6 col-md-4">
        <div className="card h-100 text-center p-3 border-0 shadow-sm">
          <div className="fs-1">🔄</div>
          <h6 className="fw-bold mt-2">Easy Returns</h6>
          <p className="small text-muted">
            Hassle-free returns and easy exchange policy.
          </p>
        </div>
      </div>

      <div className="col-6 col-md-4">
        <div className="card h-100 text-center p-3 border-0 shadow-sm">
          <div className="fs-1">💬</div>
          <h6 className="fw-bold mt-2">Scent Consultation</h6>
          <p className="small text-muted">
            Expert advice to help you choose the right fragrance.
          </p>
        </div>
      </div>

    </div>
  </div>
</section>
</div>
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

export default About;