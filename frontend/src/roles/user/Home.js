import Header from "../../Components/Header";
import React, { useEffect, useState } from 'react';
import homeImage from '../../assets/123.png'; 
function Home() {
  

  return (
    
    <div className="home">
     <Header />
     <div className="container">
      <div className="left">
      <img src={homeImage} alt="Home visual" className="home-image" />
      </div>

     <div className="right">
        <h1>Social is your superpower.</h1>
        <p>Easily manage all your social media and get results with Hootsuite.</p>
        <button className="trial-btn">Start </button>
        <a href="#" className="compare-link">Compare Plans</a>
      </div>
      </div>
      
    </div>
  );
}

export default Home;
