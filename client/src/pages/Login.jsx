import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                },
            };

            const { data } = await axios.post(
                'http://localhost:5000/api/auth/login',
                { email, password },
                config
            );

            localStorage.setItem('userInfo', JSON.stringify(data));
            window.location.href = '/';
        } catch (error) {
            setError(
                error.response && error.response.data.message
                    ? error.response.data.message
                    : error.message
            );
        }
    };

    return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light position-relative"
            style={{
                background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
                overflow: 'hidden'
            }}>
            {/* Background Blobs */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '400px',
                height: '400px',
                background: 'var(--primary-color)',
                borderRadius: '50%',
                filter: 'blur(80px)',
                opacity: 0.2
            }} />
            <div style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: '400px',
                height: '400px',
                background: 'var(--secondary-color)',
                borderRadius: '50%',
                filter: 'blur(80px)',
                opacity: 0.2
            }} />
            <div style={{
                position: 'absolute',
                bottom: '-100px',
                left: '100px',
                width: '400px',
                height: '400px',
                background: 'var(--accent-color)',
                borderRadius: '50%',
                filter: 'blur(80px)',
                opacity: 0.2
            }} />

            <Container fluid className="py-5 position-relative" style={{ zIndex: 10, maxWidth: '500px' }}>
                <Card className="border-0 shadow-lg rounded-4" style={{ background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)' }}>
                    <Card.Body className="p-5">
                        <div className="text-center mb-4">
                            <h2 className="fw-bold mb-2">Welcome Back</h2>
                            <p className="text-muted">Sign in to access your account</p>
                        </div>

                        {error && <Alert variant="danger" className="border-start border-danger border-3">{error}</Alert>}

                        <Form onSubmit={submitHandler}>
                            <Form.Group className="mb-3">
                                <Form.Label className="fw-medium">Email Address</Form.Label>
                                <Form.Control
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="py-3 rounded-3"
                                    style={{ background: 'rgba(255,255,255,0.6)' }}
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label className="fw-medium">Password</Form.Label>
                                <Form.Control
                                    type="password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className="py-3 rounded-3"
                                    style={{ background: 'rgba(255,255,255,0.6)' }}
                                />
                            </Form.Group>

                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <Form.Check type="checkbox" label="Remember me" />
                                <Link to="#" className="text-primary-custom text-decoration-none small">
                                    Forgot password?
                                </Link>
                            </div>

                            <Button
                                type="submit"
                                className="w-100 py-3 fw-bold rounded-3 border-0 shadow-sm"
                                style={{
                                    background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))'
                                }}
                            >
                                Sign In
                            </Button>
                        </Form>

                        <div className="text-center mt-4">
                            <p className="text-muted small mb-0">
                                Don't have an account?{' '}
                                <Link to="/register" className="text-primary-custom fw-bold text-decoration-none">
                                    Sign up now
                                </Link>
                            </p>
                        </div>
                    </Card.Body>
                </Card>
            </Container>
        </div>
    );
};

export default Login;
