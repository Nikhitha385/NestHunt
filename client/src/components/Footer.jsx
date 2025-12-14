import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-dark text-white pt-5 pb-3 mt-auto">
            <Container>
                <Row className="mb-4">
                    <Col md={3} className="mb-4 mb-md-0">
                        <Link to="/" className="text-decoration-none fs-4 fw-bold d-block mb-3">
                            <span className="text-primary-custom">Nest</span>
                            <span style={{ color: 'var(--secondary-color)' }}>Hunt</span>
                        </Link>
                        <p className="text-muted small">
                            Finding your perfect student accommodation has never been easier. Verified listings, secure booking, and a community you can trust.
                        </p>
                    </Col>

                    <Col md={3} className="mb-4 mb-md-0">
                        <h5 className="mb-3">Quick Links</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2">
                                <Link to="/" className="text-muted text-decoration-none small">Home</Link>
                            </li>
                            <li className="mb-2">
                                <Link to="/properties" className="text-muted text-decoration-none small">Browse Properties</Link>
                            </li>
                            <li className="mb-2">
                                <Link to="/about" className="text-muted text-decoration-none small">About Us</Link>
                            </li>
                            <li className="mb-2">
                                <Link to="/contact" className="text-muted text-decoration-none small">Contact</Link>
                            </li>
                        </ul>
                    </Col>

                    <Col md={3} className="mb-4 mb-md-0">
                        <h5 className="mb-3">Legal</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2">
                                <Link to="/privacy" className="text-muted text-decoration-none small">Privacy Policy</Link>
                            </li>
                            <li className="mb-2">
                                <Link to="/terms" className="text-muted text-decoration-none small">Terms of Service</Link>
                            </li>
                            <li className="mb-2">
                                <Link to="/cookies" className="text-muted text-decoration-none small">Cookie Policy</Link>
                            </li>
                        </ul>
                    </Col>

                    <Col md={3}>
                        <h5 className="mb-3">Connect With Us</h5>
                        <div className="d-flex gap-2">
                            <a href="#" className="btn btn-outline-light btn-sm rounded-circle" style={{ width: '40px', height: '40px', padding: '8px' }}>
                                <FaFacebook size={18} />
                            </a>
                            <a href="#" className="btn btn-outline-light btn-sm rounded-circle" style={{ width: '40px', height: '40px', padding: '8px' }}>
                                <FaTwitter size={18} />
                            </a>
                            <a href="#" className="btn btn-outline-light btn-sm rounded-circle" style={{ width: '40px', height: '40px', padding: '8px' }}>
                                <FaInstagram size={18} />
                            </a>
                            <a href="#" className="btn btn-outline-light btn-sm rounded-circle" style={{ width: '40px', height: '40px', padding: '8px' }}>
                                <FaLinkedin size={18} />
                            </a>
                        </div>
                    </Col>
                </Row>

                <Row className="pt-3 border-top border-secondary">
                    <Col md={6} className="text-center text-md-start">
                        <p className="text-muted small mb-0">
                            &copy; {new Date().getFullYear()} NestHunt. All rights reserved.
                        </p>
                    </Col>
                    <Col md={6} className="text-center text-md-end">
                        <p className="text-muted small mb-0">
                            Made with ❤️ for students
                        </p>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
};

export default Footer;
