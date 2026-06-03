import React from "react";
import "./Projects.css";

function Projects() {
    const projects = [
        {
            title: "Task Management System",
            description:
                "A task management application built using React and MySQL for creating, updating, and tracking daily tasks.",
            tech: "React, JavaScript, MySQL",
            github: "https://github.com/PIYUSHMITHAGARI/Flipcart-sales-data-analysis",
            demo: "#",
            image:
                "https://images.unsplash.com/photo-1611224923853-80b023f02d71",
        },

        {
            title: "Student CRUD System",
            description:
                "A responsive CRUD application for managing student records with add, edit, delete, and view functionalities.",
            tech: "React, Vite, MySQL",
            github: "https://github.com/PIYUSHMITHAGARI/Flipcart-sales-data-analysis",
            demo: "#",
            image:
                "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
        },

        {
            title: "Explore2Go",
            description:
                "A modern tours and travels website featuring destinations, travel packages, and responsive UI design.",
            tech: "React, CSS",
            github: "#",
            demo: "https://github.com/PIYUSHMITHAGARI/Flipcart-sales-data-analysis",
            image:
                "https://images.unsplash.com/photo-1488646953014-85cb44e25828",
        },

        {
            title: "Flipkart Sales Analysis",
            description:
                "Data analysis project providing insights into sales performance, customer behavior, and product trends.",
            tech: "Python, Excel, Data Analytics",
            github: "#",
            demo: "https://github.com/PIYUSHMITHAGARI/Flipcart-sales-data-analysis",
            image:
                "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
        },
    ];

    return (
        <section id="projects" className="projects-section">
            <div className="projects-container">

                <h2 className="section-title">
                    My Projects
                </h2>

                <p className="section-subtitle">
                    Some of the projects I've worked on.
                </p>

                <div className="projects-grid">

                    {projects.map((project, index) => (
                        <div className="project-card" key={index}>

                            <img
                                src={project.image}
                                alt={project.title}
                                loading="lazy"
                            />

                            <div className="project-content">

                                <h3>{project.title}</h3>

                                <p>{project.description}</p>

                                <span className="tech-stack">
                                    {project.tech}
                                </span>

                                <div className="project-buttons">

                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn"
                                    >
                                        GitHub
                                    </a>

                                    <a
                                        href={project.demo}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn btn-secondary"
                                    >
                                        Live Demo
                                    </a>

                                </div>

                            </div>

                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}

export default Projects;