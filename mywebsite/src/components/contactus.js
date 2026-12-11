import { useNavigate } from "react-router-dom";

export const Contactus = () => {
    const navigate = useNavigate()

    const login = () => {
        alert("signup success")
        navigate("/")
    }
    return (
        <>
            {/* Contact Hero */}
            <section className="contact-hero">
                <div className="container">
                    <div className="c-text">
                        <p className="contact-label">CONTACT US</p>
                        <h1>Let's talk</h1>
                        <h3>
                            Questions, feedback, or need help with an order?
                            We're always happy to hear from you.
                        </h3>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="forms">
                <div className="container">
                    <div className="row g-4">

                        {/* Contact Information */}
                        <div className="col-md-12 col-lg-5">
                            <div className="address">
                                <h5>Contact Information</h5>
                                <p className="address-text">
                                    We'd love to hear from you. Reach out to us
                                    through any of the following channels.
                                </p>

                                <div className="leftside">

                                    <div className="icons">
                                        <div className="contact-icon">📍</div>
                                        <div>
                                            <span>Visit Us</span>
                                            <p>Vedant Tower, East</p>
                                        </div>
                                    </div>

                                    <div className="icons">
                                        <div className="contact-icon">📞</div>
                                        <div>
                                            <span>Call Us</span>
                                            <p>+91 XXXXX XXXXX</p>
                                        </div>
                                    </div>

                                    <div className="icons">
                                        <div className="contact-icon">✉</div>
                                        <div>
                                            <span>Email</span>
                                            <p>support@example.com</p>
                                        </div>
                                    </div>

                                    <div className="icons">
                                        <div className="contact-icon">🕐</div>
                                        <div>
                                            <span>Opening Hours</span>
                                            <p>Mon - Sat: 10AM - 7PM</p>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="col-md-12 col-lg-7">
                            <div className="contact-form">

                                <h2>Send us a message</h2>
                                <p>
                                    Fill out the form below and we'll get back
                                    to you as soon as possible.
                                </p>

                                <form>
                                    <div className="form-row">

                                        <div className="form-group">
                                            <label htmlFor="name">Your Name</label>
                                            <input
                                                type="text"
                                                id="name"
                                                placeholder="Enter your name"
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="email">Email Address</label>
                                            <input
                                                type="email"
                                                id="email"
                                                placeholder="Enter your email"
                                            />
                                        </div>

                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="subject">Subject</label>
                                        <input
                                            type="text"
                                            id="subject"
                                            placeholder="How can we help?"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="message">Message</label>
                                        <textarea
                                            id="message"
                                            rows="6"
                                            placeholder="Write your message..."
                                        ></textarea>
                                    </div>

                                    <button type="submit" className="send-btn" onClick={login}>
                                        Send Message
                                    </button>
                                </form>

                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <section className="why-contact">
                <div className="container">

                    <div className="section-heading text-center">
                        <h2>How can we help?</h2>
                        <p>We're here to make your experience easier.</p>
                    </div>

                    <div className="row g-4 mt-4">

                        <div className="col-12 col-md-4">
                            <div className="feature-box">
                                <div className="feature-icon">🛍️</div>
                                <h5>Order Support</h5>
                                <p>
                                    Need help with an order? Our team is happy to assist.
                                </p>
                            </div>
                        </div>

                        <div className="col-12 col-md-4">
                            <div className="feature-box">
                                <div className="feature-icon">📦</div>
                                <h5>Delivery Questions</h5>
                                <p>
                                    Have questions about shipping or delivery?
                                </p>
                            </div>
                        </div>

                        <div className="col-12 col-md-4">
                            <div className="feature-box">
                                <div className="feature-icon">💬</div>
                                <h5>Feedback</h5>
                                <p>
                                    Your feedback helps us improve our products and service.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>






        </>
    );
};
