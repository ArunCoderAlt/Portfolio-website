import React, { useState, useEffect } from 'react';
import { resumeData } from '../utils/data';
import axios from 'axios';
import './Projects.css';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                // In a real scenario, uncomment fetching from API
                // const { data } = await axios.get('/api/projects');
                // setProjects([...resumeData.projects, ...data]);

                // For now, since backend DB might be empty, just use local data
                // checking if we can fetch
                try {
                    const { data } = await axios.get('/api/projects');
                    if (Array.isArray(data) && data.length > 0) {
                        setProjects([...resumeData.projects, ...data]);
                    } else {
                        setProjects(resumeData.projects);
                    }
                } catch (e) {
                    console.log("Backend not connected or empty, employing fallback");
                    setProjects(resumeData.projects);
                }

            } catch (error) {
                console.error("Error fetching projects", error);
                setProjects(resumeData.projects);
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

    return (
        <div className="projects-page fade-in">
            <div className="container">
                <h1 className="section-title">My Projects</h1>

                {loading ? <p>Loading...</p> : (
                    <div className="projects-grid">
                        {projects.map((project, index) => (
                            <div className="project-card" key={index}>
                                <div className="project-content">
                                    <h3>{project.title}</h3>
                                    <p>{project.description}</p>
                                    <div className="project-tags">
                                        {project.tags && project.tags.map((tag, tIndex) => (
                                            <span key={tIndex} className="project-tag">{tag}</span>
                                        ))}
                                    </div>
                                    <div className="project-links">
                                        {project.githubLink && <a href={project.githubLink} target="_blank" rel="noopener noreferrer">GitHub</a>}
                                        {project.projectLink && <a href={project.projectLink} target="_blank" rel="noopener noreferrer">Live Demo</a>}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Projects;
