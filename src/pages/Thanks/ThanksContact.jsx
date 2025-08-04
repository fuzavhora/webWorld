import React from "react";
import { Link } from "react-router-dom";

const ThanksContact = () => {
  return (
    <section className="thanks-section">
      <div className="container">
        <div className="thanks-box">
          <div className="thanks-emoji">✅</div>
          <h1 className="thanks-heading">Thank You!</h1>
          <p className="thanks-text">
            We've received your message and will get back to you as soon as possible.
          </p>
          <Link to="/" className="thanks-button">
            Go Back Home
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ThanksContact;
