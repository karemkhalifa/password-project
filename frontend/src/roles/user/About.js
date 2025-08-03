import Header from "../../Components/Header";
import React, { useEffect, useState } from 'react';
import AboutImage from '../../assets/22.jpg'; 
function About() {
  

  return (
    
    <div className="About">
     <Header />
      
      <img src={AboutImage} alt="About visual" className="About-image" />
      <div className="button-wrapper">
      <button className="go-button">
  <a href="/Home">Go to Home</a>
</button>
       

      <button className="go-button2">
  <a href="/password">Go to Password Management</a>
</button>
</div>
      
    </div>
  );
}

export default About;
