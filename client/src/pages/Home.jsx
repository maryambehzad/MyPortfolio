import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="page home">
      <h1>Welcome to My Portfolio</h1>
      <p className="subtitle">
        Hello, I'm Maryam Behzad, a Game Developer in training.
      </p>

      <div className="mission">
        <h2>My Mission</h2>
        <p>
          My mission is to build attractive games while continuously
          learning new technologies.
        </p>
      </div>

      <Link to="/about" className="button">
        Learn More About Me
      </Link>
    </div>
  );
}

export default React.memo(Home);