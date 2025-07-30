import Header from "../../Components/Header";
import React, { useEffect, useState } from 'react';
import homeImage from '../../assets/123.png'; 
function Home() {
  const [message, setMessage] = useState('Hello to Home');

  useEffect(() => {
    const timer = setTimeout(() => {
      setMessage('Hello to Home');
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    
    <div className="home">
     <Header />
      <h2>{message}</h2>
      <img src={homeImage} alt="Home visual" className="home-image" />
       <p></p>
       <p></p>

      <button className="go-button">
  <a href="/password">Go to Password Management</a>
</button>
      
    </div>
  );
}

export default Home;
