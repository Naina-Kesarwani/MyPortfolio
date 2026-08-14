import React, { useState, useRef } from 'react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
        botcheck: ''
    });
    const [status, setStatus] = useState({
        submitting: false,
        submitted: false,
        error: false,
        message: ''
    });
    const formRef = useRef(null);

    // Handle form input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Validate form before submission
    const validateForm = () => {
        const { name, email, subject, message } = formData;

        if (!name.trim()) {
            setStatus({
                submitting: false,
                submitted: false,
                error: true,
                message: 'Please enter your full name.'
            });
            return false;
        }

        if (!email.trim()) {
            setStatus({
                submitting: false,
                submitted: false,
                error: true,
                message: 'Please enter your email address.'
            });
            return false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setStatus({
                submitting: false,
                submitted: false,
                error: true,
                message: 'Please enter a valid email address.'
            });
            return false;
        }

        if (!subject.trim()) {
            setStatus({
                submitting: false,
                submitted: false,
                error: true,
                message: 'Please enter a subject.'
            });
            return false;
        }

        if (!message.trim()) {
            setStatus({
                submitting: false,
                submitted: false,
                error: true,
                message: 'Please enter your message.'
            });
            return false;
        }

        return true;
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Reset previous status
        setStatus({
            submitting: false,
            submitted: false,
            error: false,
            message: ''
        });

        // Validate form
        if (!validateForm()) {
            return;
        }

        // Use the access key directly (hardcoded for reliability)
        const accessKey = '8ac5a11f-83e2-43ad-9203-9d217c5cfe25';

        // Start submission
        setStatus({
            submitting: true,
            submitted: false,
            error: false,
            message: 'Sending...'
        });

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json'
                },
                body: JSON.stringify({
                    access_key: accessKey,
                    name: formData.name,
                    email: formData.email,
                    subject: formData.subject,
                    message: formData.message,
                    from_name: 'Naina Portfolio'
                    // Removed botcheck as it's not needed for this implementation
                })
            });

            const data = await response.json();
            console.log('Web3Forms Response:', data); // Debug log

            if (data.success) {
                // Success!
                setStatus({
                    submitting: false,
                    submitted: true,
                    error: false,
                    message: '✨ Thank you! Your message has been sent successfully. I\'ll get back to you soon!'
                });

                // Reset form
                setFormData({
                    name: '',
                    email: '',
                    subject: '',
                    message: '',
                    botcheck: ''
                });

                // Auto-hide success message after 8 seconds
                setTimeout(() => {
                    setStatus(prev => ({
                        ...prev,
                        submitted: false,
                        message: ''
                    }));
                }, 8000);
            } else {
                // Error from Web3Forms
                setStatus({
                    submitting: false,
                    submitted: false,
                    error: true,
                    message: data.message || 'Something went wrong. Please try again.'
                });
            }
        } catch (error) {
            // Network or other error
            setStatus({
                submitting: false,
                submitted: false,
                error: true,
                message: 'Network error. Please check your connection and try again.'
            });
            console.error('Form submission error:', error);
        }
    };

    // Doodle SVG components (same as before)
    const getDoodlePaperPlane = () => (
        <svg className="contact-doodle contact-doodle-plane" viewBox="0 0 40 40" aria-hidden="true">
            <path d="M 8 20 L 18 12 L 28 20 L 18 16 Z" stroke="#B8860B" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 18 16 L 22 8" stroke="#B8860B" strokeWidth="1" strokeDasharray="2,3" strokeLinecap="round" />
            <path d="M 18 16 L 14 24" stroke="#B8860B" strokeWidth="1" strokeDasharray="2,3" strokeLinecap="round" />
            <path d="M 28 20 L 32 16" stroke="#B8860B" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    );

    const getDoodleStars = () => (
        <svg className="contact-doodle contact-doodle-stars" viewBox="0 0 60 30" aria-hidden="true">
            <text x="2" y="16" fontSize="12" fill="#B8860B" opacity="0.3">✦</text>
            <text x="20" y="8" fontSize="8" fill="#B8860B" opacity="0.2">✦</text>
            <text x="42" y="24" fontSize="10" fill="#B8860B" opacity="0.25">✦</text>
            <text x="52" y="10" fontSize="6" fill="#B8860B" opacity="0.15">✦</text>
        </svg>
    );

    const getDoodleArrow = () => (
        <svg className="contact-doodle contact-doodle-arrow" viewBox="0 0 50 20" aria-hidden="true">
            <path d="M 5 12 Q 15 4 25 8 Q 35 12 45 8" stroke="#B8860B" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <path d="M 45 8 L 42 4 M 45 8 L 42 12" stroke="#B8860B" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </svg>
    );

    const getDoodleTape = () => (
        <svg className="contact-doodle contact-doodle-tape" viewBox="0 0 30 40" aria-hidden="true">
            <rect x="8" y="2" width="14" height="36" rx="2" fill="rgba(184, 134, 11, 0.06)" stroke="rgba(184, 134, 11, 0.12)" strokeWidth="1" />
            <line x1="12" y1="8" x2="18" y2="8" stroke="rgba(184, 134, 11, 0.08)" strokeWidth="0.5" />
            <line x1="12" y1="14" x2="18" y2="14" stroke="rgba(184, 134, 11, 0.08)" strokeWidth="0.5" />
            <line x1="12" y1="20" x2="18" y2="20" stroke="rgba(184, 134, 11, 0.08)" strokeWidth="0.5" />
            <line x1="12" y1="26" x2="18" y2="26" stroke="rgba(184, 134, 11, 0.08)" strokeWidth="0.5" />
        </svg>
    );

    const getDoodleEnvelope = () => (
        <svg className="contact-doodle contact-doodle-envelope" viewBox="0 0 50 40" aria-hidden="true">
            <rect x="6" y="10" width="38" height="24" rx="2" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <path d="M 6 14 L 25 28 L 44 14" stroke="#B8860B" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="25" cy="22" r="2" stroke="#B8860B" strokeWidth="1" fill="none" />
            <path d="M 44 34 L 6 34" stroke="#B8860B" strokeWidth="1" strokeDasharray="2,3" strokeLinecap="round" />
        </svg>
    );

    const getDoodleDottedPath = () => (
        <svg className="contact-doodle contact-doodle-dotted" viewBox="0 0 80 20" aria-hidden="true">
            <path d="M 2 10 Q 20 2 40 10 Q 60 18 78 10" stroke="#B8860B" strokeWidth="1.5" fill="none" strokeDasharray="3,4" strokeLinecap="round" />
            <circle cx="2" cy="10" r="3" stroke="#B8860B" strokeWidth="1.5" fill="none" />
            <circle cx="78" cy="10" r="3" stroke="#B8860B" strokeWidth="1.5" fill="none" />
        </svg>
    );

    return (
        <section id="contact" className="contact-section">
            <div className="contact-container">
                {/* Doodle Decorations */}
                <div className="contact-decorations">
                    {getDoodleStars()}
                    {getDoodlePaperPlane()}
                    {getDoodleArrow()}
                </div>

                <div className="contact-grid">
                    {/* Left Column - Intro & Info */}
                    <div className="contact-info">
                        <div className="contact-info-content">
                            <span className="contact-eyebrow">LET'S CONNECT</span>
                            <h2 className="contact-heading">Have an idea? Let's build it together.</h2>
                            <p className="contact-description">
                                Whether you have a project, an opportunity, or just want to say hello,
                                my inbox is always open.
                            </p>

                            <div className="contact-handwritten">
                                <span className="contact-handwritten-text">
                                    A good conversation can become a great product ✦
                                </span>
                                {getDoodleDottedPath()}
                            </div>

                            <div className="contact-details">
                                <div className="contact-detail-item">
                                    <span className="contact-detail-icon">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                            <polyline points="22,6 12,13 2,6" />
                                        </svg>
                                    </span>
                                    <div>
                                        <span className="contact-detail-label">Email</span>
                                        <a href="mailto:nainakesarwani5@gmail.com" className="contact-detail-value">
                                            nainakesarwani5@gmail.com
                                        </a>
                                    </div>
                                </div>

                                <div className="contact-detail-item">
                                    <span className="contact-detail-icon">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                            <circle cx="12" cy="10" r="3" />
                                        </svg>
                                    </span>
                                    <div>
                                        <span className="contact-detail-label">Location</span>
                                        <span className="contact-detail-value">Prayagraj, Uttar Pradesh, India</span>
                                    </div>
                                </div>

                                <div className="contact-detail-item contact-detail-social">
                                    <span className="contact-detail-icon">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B8860B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                                        </svg>
                                    </span>
                                    <div>
                                        <span className="contact-detail-label">Connect</span>
                                        <div className="contact-social-links">
                                            <a
                                                href="https://github.com/Naina-Kesarwani"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="contact-social-link"
                                                aria-label="GitHub Profile"
                                            >
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.15 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.62.24 2.85.12 3.15.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                                                </svg>
                                            </a>
                                            <a
                                                href="https://www.linkedin.com/in/naina-kesarwani/"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="contact-social-link"
                                                aria-label="LinkedIn Profile"
                                            >
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                                </svg>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {getDoodleEnvelope()}
                        </div>
                    </div>

                    {/* Right Column - Form */}
                    <div className="contact-form-wrapper">
                        <div className="contact-form-card">
                            {getDoodleTape()}

                            <div className="contact-form-header">
                                <h3 className="contact-form-title">Send a Message</h3>
                                <p className="contact-form-subtitle">I'll get back to you within 24 hours</p>
                            </div>

                            <form
                                ref={formRef}
                                className="contact-form"
                                onSubmit={handleSubmit}
                                noValidate
                            >
                                {/* Honeypot field - hidden from real users */}
                                <div className="contact-honeypot">
                                    <label htmlFor="contact-botcheck">Botcheck</label>
                                    <input
                                        type="text"
                                        id="contact-botcheck"
                                        name="botcheck"
                                        value={formData.botcheck}
                                        onChange={handleChange}
                                        tabIndex="-1"
                                        autoComplete="off"
                                    />
                                </div>

                                <div className="contact-form-group">
                                    <label htmlFor="contact-name" className="contact-form-label">
                                        Full Name <span className="contact-required">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="contact-name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="contact-form-input"
                                        placeholder="John Doe"
                                        required
                                        autoComplete="name"
                                        disabled={status.submitting}
                                        aria-required="true"
                                    />
                                </div>

                                <div className="contact-form-group">
                                    <label htmlFor="contact-email" className="contact-form-label">
                                        Email Address <span className="contact-required">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        id="contact-email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="contact-form-input"
                                        placeholder="john@example.com"
                                        required
                                        autoComplete="email"
                                        disabled={status.submitting}
                                        aria-required="true"
                                    />
                                </div>

                                <div className="contact-form-group">
                                    <label htmlFor="contact-subject" className="contact-form-label">
                                        Subject <span className="contact-required">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="contact-subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        className="contact-form-input"
                                        placeholder="Project collaboration"
                                        required
                                        autoComplete="subject"
                                        disabled={status.submitting}
                                        aria-required="true"
                                    />
                                </div>

                                <div className="contact-form-group">
                                    <label htmlFor="contact-message" className="contact-form-label">
                                        Message <span className="contact-required">*</span>
                                    </label>
                                    <textarea
                                        id="contact-message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="contact-form-textarea"
                                        placeholder="Tell me about your project or idea..."
                                        rows="5"
                                        required
                                        disabled={status.submitting}
                                        aria-required="true"
                                    />
                                </div>

                                {/* Status messages */}
                                <div
                                    className="contact-status"
                                    aria-live="polite"
                                    role="status"
                                >
                                    {status.message && (
                                        <div className={`contact-status-message ${status.error ? 'contact-status-error' : status.submitted ? 'contact-status-success' : 'contact-status-info'}`}>
                                            {status.message}
                                        </div>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    className="contact-submit-btn"
                                    disabled={status.submitting}
                                    aria-busy={status.submitting}
                                >
                                    <span className="contact-submit-text">
                                        {status.submitting ? 'Sending...' : 'Send Message'}
                                    </span>
                                    {!status.submitting && (
                                        <span className="contact-submit-icon">
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <line x1="22" y1="2" x2="11" y2="13" />
                                                <polygon points="22 2 15 22 11 13 2 9 22 2" />
                                            </svg>
                                        </span>
                                    )}
                                    {status.submitting && (
                                        <span className="contact-submit-spinner">
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                                            </svg>
                                        </span>
                                    )}
                                </button>

                                <p className="contact-form-footer">
                                    ✦ I'll respond within 24 hours ✦
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;