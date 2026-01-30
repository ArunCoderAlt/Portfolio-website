import React from 'react';
import { resumeData } from '../utils/data';
import './Resume.css';

const Resume = () => {
    return (
        <div className="resume-page fade-in">
            <div className="container">
                <div className="resume-header">
                    <h1>My Resume</h1>
                    {/* <a href="/resume.pdf" download className="btn btn-primary">Download PDF</a> */}
                </div>

                <div className="resume-section">
                    <h2>Profile</h2>
                    <p>{resumeData.personal.summary}</p>
                </div>

                <div className="resume-section">
                    <h2>Education</h2>
                    <div className="timeline">
                        {resumeData.education.map((edu, index) => (
                            <div className="timeline-item" key={index}>
                                <h3>{edu.institution}</h3>
                                <p className="timeline-degree">{edu.degree}</p>
                                <p className="timeline-date">{edu.duration}</p>
                                <p className="timeline-score">{edu.score}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="resume-section">
                    <h2>Work Experience & Internships</h2>
                    <div className="timeline">
                        {resumeData.internships.map((job, index) => (
                            <div className="timeline-item" key={index}>
                                <h3>{job.role}</h3>
                                <p className="timeline-company">{job.company}</p>
                                <p className="timeline-date">{job.duration}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="resume-section">
                    <h2>Skills</h2>
                    <div className="skills-grid">
                        <div className="skill-category">
                            <h3>Languages</h3>
                            <div className="tags">
                                {resumeData.skills.languages.map((skill, i) => <span key={i} className="tag">{skill}</span>)}
                            </div>
                        </div>
                        <div className="skill-category">
                            <h3>Technical</h3>
                            <div className="tags">
                                {resumeData.skills.technical.map((skill, i) => <span key={i} className="tag">{skill}</span>)}
                            </div>
                        </div>
                        <div className="skill-category">
                            <h3>Soft Skills</h3>
                            <div className="tags">
                                {resumeData.skills.soft.map((skill, i) => <span key={i} className="tag">{skill}</span>)}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="resume-section">
                    <h2>Awards & Certificates</h2>
                    <ul className="awards-list">
                        {resumeData.awards.map((award, index) => (
                            <li key={index}>{award}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Resume;
