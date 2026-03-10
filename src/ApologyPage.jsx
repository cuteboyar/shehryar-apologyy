import React, { useState } from "react";
import "./apology.css";

function ApologyPage() {
  const [forgive, setForgive] = useState(false);

  const moveNoButton = (e) => {
    const btn = e.target;

    // screen width ke hisaab se random movement
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;

    btn.style.transform = `translate(${x}px, ${y}px)`;
  };

  return (
    <div className="container">
      <div className="hearts"></div>

      <h1 className="title">I'm Really Sorry ❤️</h1>

      {!forgive ? (
        <>
          <img
            className="gif"
            src="https://media.giphy.com/media/l2QDM9Jnim1YVILXa/giphy.gif"
            alt="sorry"
          />

          <p className="message">
            I know I made a mistake and hurt you...  
            But please believe me, you are the most important person in my life.  
            My day feels empty without your smile.  
            Can you please forgive me? 🥺❤️
          </p>

          <div className="buttons">
            <button
              className="yesBtn"
              onClick={() => setForgive(true)}
            >
              Yes I Forgive You ❤️
            </button>

            <button
              className="noBtn"
              onMouseEnter={moveNoButton} // Desktop hover
              onTouchStart={moveNoButton} // Mobile touch
            >
              No 😒
            </button>
          </div>
        </>
      ) : (
        <>
          <h2 className="thankyou">You made my day! 🥺❤️</h2>

          <img
            className="gif"
            src="https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif"
            alt="love"
          />

          <p className="message">
            Thank you for forgiving me.  
            I promise I'll try every day to make you smile.  
            You are the best thing that ever happened to me ❤️
          </p>
        </>
      )}
    </div>
  );
}

export default ApologyPage;