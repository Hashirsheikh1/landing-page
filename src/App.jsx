import React, { useEffect, useState } from "react";
import Img from "./assets/mk-ultimate-logo.png"
import Fire from "./assets/fire-fills.png"
import Person from "./assets/user-fills.png"
import Trophy from "./assets/trophy-fill.png"

export default function App() {
  const [loading, setLoading] = useState(true);
  const [enter, setEnter] = useState(false);

  const [bgActive, setBgActive] = useState(false);

  const [pos, setPos] = useState({ x: 50, y: 50 });

  useEffect(() => {

    const timer = setTimeout(() => {
      setLoading(false);
      setTimeout(() => setEnter(true), 300);

    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const handleMove = (e) => {

    const heroText = document.querySelector(".hero-text");
    
    const rect = heroText.getBoundingClientRect();

    const buffer = 100; 
    if (
      e.clientX >= rect.left - buffer &&
    
    
      e.clientX <= rect.right + buffer &&
      
      e.clientY >= rect.top - buffer &&

      e.clientY <= rect.bottom + buffer
    ) {
      setBgActive(true);
    } else {

      setBgActive(false);


    }

    const x = (e.clientX / window.innerWidth) * 100;

    const y = (e.clientY / window.innerHeight) * 100;

    setPos({ x, y });
  };

  return (

    <div onMouseMove={handleMove}>
      <div className={`loader ${!loading ? "slide-out" : ""}`}>

        <div className="loader-content">
        
          <div className="ring"></div>
          <h1>PREPARE FOR BATTLE</h1>
        </div>
      </div>

      {!loading && (
        <>
          <nav className={`navbar ${enter ? "show" : ""}`}>
        
            <h2><img src={Img} width={150} alt="" /></h2>
            <div className="nav-links">
        
              <a href="#">Home</a>
              <a href="#">Fighters</a>
              <a href="#">Arena</a>
              
              <a href="#">Contact</a>
            </div>
          </nav>

          <div className={`hero ${enter ? "zoom" : ""}`}>
            <div
              
              className={`bg ${bgActive ? "active" : ""}`}
              style={{
              
                backgroundPosition: `${pos.x}% ${pos.y}%`,
              }}
            ></div>

            <h1 className={`hero-text ${enter ? "show-text" : ""}`}>

              WHO IS NEXT?
            </h1>
          </div>

          <div className={`bottom ${enter ? "show" : ""}`}>
            <div className="card"> <img src={Person} alt="" />Choose Your Fighter</div>

            <div className="card"><img src={Fire} alt="" />  Enter The Arena</div>
            
            <div className="card"><img src={Trophy} alt="" /> Become Champion</div>
          </div>
        </>
      )}
    </div>
  );
}

