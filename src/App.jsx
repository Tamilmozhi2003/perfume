import React,{useEffect} from 'react';
import './App.css';
import Home from'./Components/Home';
import Products from './Components/Products';
import About from './Components/About';
import Contact from './Components/Contact';
import { HashRouter,Routes,Route } from 'react-router-dom';
import Aos from 'aos';
import 'aos/dist/aos.css';
function App() {
useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
    });
  }, []);
  return (
    <>
      
       <HashRouter> <Routes>
        <Route path="/" element={<Home/>}/>
         <Route path="/Products" element={<Products/>}/>
         <Route path="/About" element={<About/>}/>
         <Route path="/Contact" element={<Contact/>}/>
      </Routes></HashRouter>

    </>
  );
}

export default App;