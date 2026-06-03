import React from "react";
import "./About.css";

function About() {
    return (
        <section id="about" className="about-section">
            <div className="about-container">

                <div className="about-image">
                    <img src="Portfolio-web\src\assets\6fb9ce32-2cd0-4857-b4f1-62875416188a-md.jpeg" alt="About Me" />
                </div>

                <div className="about-content">
                    <h2>About Me</h2>

                    <p>
                        Hello! I'm <span className="highlight">Piyush Mithagari</span>,
                        a passionate Information Engineering student with a strong interest
                        in Web Development and Software Engineering.
                    </p>

                    <p>
                        I specialize in building responsive and user-friendly web
                        applications using modern technologies such as React.js,
                        JavaScript, Spring Boot, and MySQL.
                    </p>

                    <p>
                        I enjoy solving real-world problems through technology and
                        continuously learning new tools and frameworks to improve my
                        development skills.
                    </p>

                    <div className="about-details">
                        <div className="detail-card">
                            <h3>🎓 Education</h3>
                            <p>B.E. Information Engineering</p>
                        </div>

                        <div className="detail-card">
                            <h3>💻 Experience</h3>
                            <p>Frontend & Full Stack Projects</p>
                        </div>

                        <div className="detail-card">
                            <h3>🚀 Goal</h3>
                            <p>Software Developer in a Top MNC</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default About;