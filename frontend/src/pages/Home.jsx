import React from 'react';
import { resumeData } from '../utils/data';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
    return (
        <div className="home-page fade-in">
            <section className="hero">
                <div className="container hero-content">
                    <h1 className="hero-title">
                        Hi, I'm <span className="highlight">{resumeData.personal.name}</span>
                    </h1>
                    <h2 className="hero-subtitle">
                        {resumeData.personal.role}
                    </h2>
                    <p className="hero-description">
                        {resumeData.personal.summary}
                    </p>
                    <div className="hero-buttons">
                        <Link to="/projects" className="btn btn-primary">View Projects</Link>
                        <Link to="/contact" className="btn btn-outline">Contact Me</Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
