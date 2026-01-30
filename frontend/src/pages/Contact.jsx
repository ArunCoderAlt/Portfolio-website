import React, { useState } from 'react';
import api from '../services/api'; // using the instance, though relative path to api works too if proxy set up
import './Contact.css';
import { resumeData } from '../utils/data';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState(null); // null, 'sending', 'success', 'error'

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');
        try {
            // Try sending to backend
            await api.post('/api/contact', formData);
            setStatus('success');
            setFormData({ name: '', email: '', message: '' });
        } catch (error) {
            console.error(error);
            // If backend fails (e.g. not running), display specific message or just success for demo if wanted?
            // User requested "Contact form with email + DB storage".
            // If DB is not connected, it throws.
            // Professional behavior: show error.
            setStatus('error');
        }
    };

    return (
        <div className="contact-page fade-in">
            <div className="container contact-container">
                <div className="contact-info">
                    <h1>Get In Touch</h1>
                    <p>
                        I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>
                    <div className="contact-details">
                        <div className="detail-item">
                            <span>Email:</span> <a href={`mailto:${resumeData.personal.email}`}>{resumeData.personal.email}</a>
                        </div>
                        <div className="detail-item">
                            <span>Phone:</span> <span>{resumeData.personal.phone}</span>
                        </div>
                        <div className="social-links">
                            <a href={resumeData.personal.github} target="_blank" rel="noreferrer">GitHub</a>
                            <a href={resumeData.personal.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                        </div>
                    </div>
                </div>

                <div className="contact-form-wrapper">
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                rows="5"
                                value={formData.message}
                                onChange={handleChange}
                                required
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                            {status === 'sending' ? 'Sending...' : 'Send Message'}
                        </button>
                        {status === 'success' && <p className="success-msg">Message sent successfully!</p>}
                        {status === 'error' && <p className="error-msg">Failed to send message. Please try again.</p>}
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
