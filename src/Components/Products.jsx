import React,{useEffect} from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image3 from '../assets/images/i1.jpg';
import image4 from '../assets/images/i2.jpg';
import image5 from '../assets/images/i3.jpg';
import image6 from '../assets/images/i4.jpg';
import image7 from '../assets/images/i5.jpg';

import image10 from '../assets/images/p1.jpg';
import image11 from '../assets/images/p2.jpg';
import image12 from '../assets/images/p3.jpg';
import image13 from '../assets/images/p4.jpg';
import image14 from '../assets/images/a1.jpg';
import image15 from '../assets/images/a2.jpg';
import image16 from '../assets/images/a3.jpg';
import Aos from 'aos';
import 'Aos/dist/aos.css';
function product() {
 useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
    });
  }, []);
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

      <div class="container my-5 text-center">
       
        <h2 class="fw-bold mb-4">Shop By Category</h2>
      
        <div class="row g-4 justify-content-center">
      
          <div class="col-6 col-sm-4 col-md-2"data-aos="flip-right">
            <img src={image3} class="category-img"/>
            <h6 class="mt-2">🌊 Oceanic / Aquatic</h6>
            <small class="text-muted">Fresh sea-breeze</small>
          </div>
      
          <div class="col-6 col-sm-4 col-md-2"data-aos="flip-right">
            <img src={image4} class="category-img"/>
            <h6 class="mt-2">🌙 Musk Collection</h6>
            <small class="text-muted">Sensual and elegant</small>
          </div>
      
          <div class="col-6 col-sm-4 col-md-2"data-aos="flip-right">
            <img src={image5} class="category-img"/>
            <h6 class="mt-2">💎Luxury & Premium</h6>
            <small class="text-muted">Premium quality</small>
          </div>
      
          <div class="col-6 col-sm-4 col-md-2"data-aos="flip-right">
            <img src={image6} class="category-img"/>
            <h6 class="mt-2">🌼 Everyday Wear</h6>
            <small class="text-muted">Light perfumes</small>
          </div>
      
          <div class="col-6 col-sm-4 col-md-2"data-aos="flip-right">
            <img src={image7} class="category-img"/>
            <h6 class="mt-2">Unisex Perfumes</h6>
            <small class="text-muted">Perfect for both men</small>
          </div>
      
    </div>
    </div>

      <div class="container my-5">
  <h4 class="text-center fw-bold mb-4">Our Best Sellers Products</h4>

  <div class="row g-4">


    <div class="col-6 col-md-3"data-aos="flip-right">
      <div class="card product-card h-100 border-0 shadow-sm position-relative">
        <span class="badge bg-success position-absolute top-0 start-0 m-2">-25%</span>
        <img src={image10} class="card-img-top" alt=""/>
        <div class="card-body text-center">
          <h6 class="mb-1">🌸 Floral Perfumes</h6>
          <h5 class="fw-bold">Soft and romantic</h5>
          
          <button class="btn btn-outline-dark btn-sm w-100">Add to Cart</button>
        </div>
      </div>
    </div>


    <div class="col-6 col-md-3"data-aos="flip-right">
      <div class="card product-card h-100 border-0 shadow-sm position-relative">
        <span class="badge bg-warning text-dark position-absolute top-0 start-0 m-2">New</span>
        <img src={image11} class="card-img-top" alt=""/>
        <div class="card-body text-center">
          <h6 class="mb-1">🌿 Fresh & Citrus</h6>
          <h5 class="fw-bold">energizing scents.</h5>
          
          <button class="btn btn-outline-dark btn-sm w-100">Add to Cart</button>
        </div>
      </div>
    </div>

    
    <div class="col-6 col-md-3"data-aos="flip-right">
      <div class="card product-card h-100 border-0 shadow-sm position-relative">
        <span class="badge bg-danger position-absolute top-0 start-0 m-2">Hot</span>
        <img src={image12} class="card-img-top" alt=""/>
        <div class="card-body text-center">
          <h6 class="mb-1">🌲 Woody Scents</h6>
          <h5 class="fw-bold">bold fragrances.</h5>
          
          <button class="btn btn-outline-dark btn-sm w-100">Add to Cart</button>
        </div>
      </div>
    </div>

    
    <div class="col-6 col-md-3"data-aos="flip-right">
      <div class="card product-card h-100 border-0 shadow-sm position-relative">
        <span class="badge bg-primary position-absolute top-0 start-0 m-2">-10%</span>
        <img src={image13} class="card-img-top" alt=""/>
        <div class="card-body text-center">
          <h6 class="mb-1">🍬 Sweet & Vanilla</h6>
           <h5 class="fw-bold">Smooth, creamy,aroms.</h5>
          
          <button class="btn btn-outline-dark btn-sm w-100">Add to Cart</button>
        </div>
      </div>
    </div>

  </div>
</div>

<h4 className="text-center fw-bold mb-4">New Arrivals</h4>

<div className="row justify-content-center g-4">

  <div className="col-6 col-md-4"data-aos="flip-right">
    <div className="card h-100 border-0 shadow-sm text-center p-3">
      <img src={image14} className="img-fluid rounded mb-2" alt="Midnight Bloom" />
      <h6 className="fw-bold">Midnight Bloom</h6>
      <p className="small text-muted">
        Fresh floral notes with soft musk. Light, elegant, and long-lasting.
      </p>
      <button className="btn btn-warning btn-sm">View Product</button>
    </div>
  </div>

  <div className="col-6 col-md-4"data-aos="flip-right">
    <div className="card h-100 border-0 shadow-sm text-center p-3">
      <img src={image15} className="img-fluid rounded mb-2" alt="Royal Oud Luxe" />
      <h6 className="fw-bold">Royal Oud Luxe</h6>
      <p className="small text-muted">
        Rich oud with warm spices for a premium fragrance feel.
      </p>
      <button className="btn btn-warning btn-sm">View Product</button>
    </div>
  </div>

  <div className="col-6 col-md-4"data-aos="flip-right">
    <div className="card h-100 border-0 shadow-sm text-center p-3">
      <img src={image16} className="img-fluid rounded mb-2" alt="Citrus Wave" />
      <h6 className="fw-bold">Citrus Wave</h6>
      <p className="small text-muted">
        Zesty citrus with cool aquatic notes for summer freshness.
      </p>
      <button className="btn btn-warning btn-sm">View Product</button>
    </div>
  </div>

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

export default product;