import React from "react";
import "./Skills.css";

function Skills() {
    const skills = [
        { name: "HTML5", level: "90%" },
        { name: "CSS3", level: "85%" },
        { name: "JavaScript", level: "88%" },
        { name: "React.js", level: "90%" },
        { name: "Spring Boot", level: "80%" },
        { name: "MySQL", level: "85%" },
        { name: "Git", level: "80%" },
        { name: "GitHub", level: "85%" },
    ];

    return (
        <section id="skills" className="skills-section">
            <div className="skills-container">

                <h2 className="skills-title">
                    My Skills
                </h2>

                <p className="skills-subtitle">
                    Technologies and tools I use to build modern web applications.
                </p>

                <div className="skills-grid">

                    {skills.map((skill, index) => (
                        <div className="skill-card" key={index}>

                            <div className="skill-header">
                                <h3>{skill.name}</h3>
                                <span>{skill.level}</span>
                            </div>

                            <div className="progress-bar">
                                <div
                                    className="progress-fill"
                                    style={{ width: skill.level }}
                                ></div>
                            </div>

                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}

export default Skills;