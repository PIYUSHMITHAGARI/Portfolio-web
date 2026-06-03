import React, { useState } from "react";
import "./Contact.css";
function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        alert("Message Sent Successfully!");

        setFormData({
            name: "",
            email: "",
            message: "",
        });
    };

    return (
        <section id="contact" className="contact-section">
            <div className="contact-container">

                <div className="contact-info">
                    <h2>Contact Me</h2>

                    <p>
                        Have a project in mind or want to connect?
                        Feel free to reach out.
                    </p>

                    <div className="info-box">
                        <h4>Email</h4>
                        <p>pmithagari@gmail.com</p>
                    </div>

                    <div className="info-box">
                        <h4>Phone</h4>
                        <p>+91 9527153634</p>
                    </div>

                    <div className="info-box">
                        <h4>Location</h4>
                        <p>Alibag, Maharashtra</p>
                    </div>

                    <div className="social-links">
                        <a href="https://github.com/PIYUSHMITHAGARI" target="_blank" rel="noreferrer">
                            GitHub
                        </a>

                        <a href="https://www.linkedin.com/in/piyush-mithagari/" target="_blank" rel="noreferrer">
                            LinkedIn
                        </a>
                    </div>
                </div>

                <div className="contact-form">
                    <form onSubmit={handleSubmit}>

                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Your Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        <textarea
                            name="message"
                            rows="6"
                            placeholder="Your Message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                        ></textarea>

                        <button type="submit">
                            Send Message
                        </button>

                    </form>
                </div>

            </div>
        </section>
    );
}

export default Contact;
