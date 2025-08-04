import React from "react";
import { useNavigate } from "react-router-dom";

const Contact = () => {
  const navigate = useNavigate()
  const handleFormSubmit = (formData) => {
    const formInputData = Object.fromEntries(formData.entries());
    console.log(formInputData);
    navigate("/thank-you")
  };
  return (
    <section className="section-contact">
      <h1 className="container-title">Contact Us</h1>

      <div className="contact-wrapper container">
        <form action={handleFormSubmit}>
          <input
            type="text"
            className="fomr-control"
            placeholder="enter your name"
            name="username"
            required
            autoComplete="false"
          />

          <input
            type="email"
            className="fomr-control"
            placeholder="enter your email"
            name="email"
            required
            autoComplete="false"
          />

          <textarea
            name="message"
            className="form-control"
            rows="10"
            placeholder="Enter your message"
            required
            autoComplete="false"
          ></textarea>

          <button type="sumbit" value="send">
            Send
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
