import React from "react";
import "./Resume.css";
function Resume() {
    return (
        <section id="resume" className="resume-section">
            <div className="resume-container">

                <h2 className="resume-title">
                    Resume
                </h2>

                <p className="resume-description">
                    Download my resume to learn more about my education,
                    technical skills, projects, and experience.
                </p>

                <div className="resume-content">

                    <div className="resume-card">
                        <h3>Education</h3>

                        <p>
                            Bachelor of Engineering in Information Engineering
                        </p>

                        <span>
                            Graduating Year: 2026
                        </span>
                    </div>

                    <div className="resume-card">
                        <h3>Technical Skills</h3>

                        <p>
                            React.js, JavaScript, HTML, CSS,
                            Spring Boot, MySQL, Git, GitHub
                        </p>
                    </div>

                    <div className="resume-card">
                        <h3>Projects</h3>

                        <p>
                            Task Management System,
                            Student CRUD System,
                            Explore2Go,
                            Flipkart Sales Analysis
                        </p>
                    </div>

                </div>

                <a
                    href="C:\Users\Piyush\Downloads\Resume_Piyush_Mithagari.pdf"
                    download
                    className="resume-btn"
                >
                    📄 Download Resume
                </a>

            </div>
        </section>
    );
}

export default Resume;