import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image1 from '../assets/images/home.jpg';
import image2 from '../assets/images/c1.jpg';

import image8 from '../assets/images/c2.jpg';
import image9 from '../assets/images/c3.jpg';


function Home() {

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
      
      

    
      <div className="text-dark">

      
        <section
          className="text-center text-white d-flex align-items-center justify-content-center"
          style={{
            backgroundImage: `url(${image1})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            height: '90vh',
          }}
        >
          <div className="container">
  <div className="row">
    <div className="col-md-6">
      <h1 className="fw-bold">Discover Your Signature Scent</h1>
      <p>Explore premium perfumes crafted for every mood and moment.</p>
      <Link to="/Products" className="btn btn-warning badge-btn">
        Shop Perfumes
      </Link>
    </div>
  </div>
</div>
</section>
</div>

<section className="py-5">
  <div className="container">
    <div className="row g-4">

      {/* Card 1 */}
      <div className="col-md-6"data-aos="flip-left">
        <div className="d-flex align-items-center justify-content-between bg-light rounded-4 p-4 shadow-sm">

          <div>
            <h5 className="card-title mb-1">Velvet Aura Perfume</h5> 
            <p className="card-text small text-muted fw-bold">
            Soft floral notes with warm musk for all-day freshness.  
            Long-lasting luxury scent for everyday elegance.  
            One spray, unforgettable presence.
          </p>
            
            
          </div>

          <img
            src={image8}
            alt="Mobiles"
            className="img-fluid ms-3"
            style={{ maxWidth: "150px" }}
          />
        </div>
      </div>

      {/* Card 2 */}
      <div className="col-md-6"data-aos="flip-left">
        <div className="d-flex align-items-center justify-content-between  text-black rounded-4 p-4 shadow-sm">

          <div>
            <h5 className="card-title mb-1">Royal Musk Essence</h5>
            <p className="card-text small text-muted fw-bold">
            Deep woody and musk fragrance for a bold impression.  
            Premium blend that lasts from morning to night.  
            Perfect for special occasions and evening wear.
          </p>
          </div>

          <img
            src={image9}
            alt="Accessories"
            className="img-fluid ms-3"
            style={{ maxWidth: "150px" }}
          />
        </div>
      </div>

    </div>
  </div>
</section>
    



    <div className="container py-5">
  <div className="row align-items-center">

    {/* Left Side Image */}
    <div className="col-md-6 mb-4 mb-md-0"data-aos="flip-left">
  <img 
    src="https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800"
    alt="Perfume Collection"
    className="square-image shadow"
  />

    </div>

    {/* Right Side Content */}
    <div className="col-md-6">
      <h6 className="text-uppercase text-muted"> Premium perfumes </h6>
      <h2 className="fw-bold">Where Every Scent Tells a Story</h2>
      <p>
        Discover premium perfumes crafted to match every mood and moment.  
        From fresh florals to deep woody notes, our fragrances are designed to  
        leave a lasting impression at affordable prices.
      </p>

      <div className="row g-3 mt-3">
        <div className="col-4">
          <div className="stat-box text-center p-3 shadow-sm rounded">
            <h4>30+</h4>
            <small>Fragrance Types</small>
          </div>
        </div>
        <div className="col-4">
          <div className="stat-box text-center p-3 shadow-sm rounded">
            <h4>1500+</h4>
            <small>Perfume Varieties</small>
          </div>
        </div>
        <div className="col-4">
          <div className="stat-box text-center p-3 shadow-sm rounded">
            <h4>99%</h4>
            <small>Happy Customers</small>
          </div>
        </div>
      </div>
    </div>

  </div>
</div>



<h3 class="text-center mb-3"> Perfumes Atmosphere</h3>
  <img src={image2} className="img-fluid rounded-4 mb-5 d-block w-100"></img>



      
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

export default Home;