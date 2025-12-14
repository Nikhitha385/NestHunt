import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Navbar as BsNavbar, Container, Nav } from 'react-bootstrap';

const Navbar = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('userInfo')));

    const handleLogout = () => {
        localStorage.removeItem('userInfo');
        setUser(null);
        navigate('/');
    };

    return (
        <BsNavbar bg="white" expand="lg" className="shadow-sm py-3" style={{ zIndex: 1030 }}>
            <Container>
                <BsNavbar.Brand as={Link} to="/" className="fw-bold fs-3">
                    <span className="text-primary-custom">Nest</span>
                    <span style={{ color: 'var(--secondary-color)' }}>Hunt</span>
                </BsNavbar.Brand>
                <BsNavbar.Toggle aria-controls="basic-navbar-nav" />
                <BsNavbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto align-items-lg-center">
                        <Nav.Link as={Link} to="/" className="fw-medium px-3">
                            Home
                        </Nav.Link>
                        <Nav.Link as={Link} to="/properties" className="fw-medium px-3">
                            Properties
                        </Nav.Link>
                        {user ? (
                            <>
                                {user.role === 'owner' && (
                                    <Nav.Link as={Link} to="/dashboard" className="fw-medium px-3">
                                        Dashboard
                                    </Nav.Link>
                                )}
                                <span className="text-muted px-3 small d-none d-lg-block">
                                    Hi, {user.name.split(' ')[0]}
                                </span>
                                <button
                                    onClick={handleLogout}
                                    className="btn btn-outline-primary btn-sm rounded-pill ms-lg-2 mt-2 mt-lg-0"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Nav.Link as={Link} to="/login" className="fw-medium px-3">
                                    Login
                                </Nav.Link>
                                <Link
                                    to="/register"
                                    className="btn btn-primary btn-sm rounded-pill ms-lg-2 mt-2 mt-lg-0"
                                    style={{ background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))', border: 'none' }}
                                >
                                    Sign Up
                                </Link>
                            </>
                        )}
                    </Nav>
                </BsNavbar.Collapse>
            </Container>
        </BsNavbar>
    );
};

export default Navbar;
