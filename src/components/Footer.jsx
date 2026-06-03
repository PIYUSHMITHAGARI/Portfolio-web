import React from "react";
import "./Footer.css";
function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-logo">
                    <h2>Piyush.</h2>
                    <p>
                        Building modern web applications with
                        React, Spring Boot, and MySQL.
                    </p>
                </div>

                <div className="footer-links">
                    <h3>Quick Links</h3>

                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#projects">Projects</a>
                    <a href="#skills">Skills</a>
                    <a href="#contact">Contact</a>
                </div>

                <div className="footer-contact">
                    <h3>Connect</h3>

                    <p>📧 pmithagari@gmail.com</p>
                    <p>📱 +91 9527153634</p>

                    <div className="footer-social">

                        <a
                            href="https://github.com/PIYUSHMITHAGARI"
                            target="_blank"
                            rel="noreferrer"
                        >
                            GitHub
                        </a>

                        <a
                            href="https://www.linkedin.com/in/piyush-mithagari/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            LinkedIn
                        </a>

                    </div>
                </div>

            </div>

            <div className="footer-bottom">
                <p>
                    © {year} Piyush Mithagari. All Rights Reserved.
                </p>
            </div>
        </footer>
    );
}

export default Footer;