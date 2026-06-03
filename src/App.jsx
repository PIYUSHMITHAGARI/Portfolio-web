import React from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="app">

      <Navbar />

      <main>

        <section id="home" className="hero-section">
          <div className="hero-content">
            <h1>
              Hi, I'm <span>Piyush Mithagari</span>
            </h1>

            <h2>React & Spring Boot Developer</h2>

            <p>
              Passionate about building modern, responsive,
              and user-friendly web applications using
              React.js, Spring Boot, and MySQL.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="btn">
                View Projects
              </a>

              <a
                href="/resume.pdf"
                download
                className="btn btn-outline"
              >
                Download Resume
              </a>
            </div>
          </div>
        </section>

        <About />

        <Projects />

        <Skills />

        <Resume />

        <Contact />

      </main>

      <Footer />

    </div>
  );
}

export default App;