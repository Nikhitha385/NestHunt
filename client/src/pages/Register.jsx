import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [role, setRole] = useState('student');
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
                'http://localhost:5000/api/auth/register',
                { name, email, password, phone, role },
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
                            <h2 className="fw-bold mb-2">Create Account</h2>
                            <p className="text-muted">Join NestHunt today</p>
                        </div>

                        {error && <Alert variant="danger" className="border-start border-danger border-3">{error}</Alert>}

                        <Form onSubmit={submitHandler}>
                            <Form.Group className="mb-3">
                                <Form.Label className="fw-medium">Full Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder=""
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                    className="py-3 rounded-3"
                                    style={{ background: 'rgba(255,255,255,0.6)' }}
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label className="fw-medium">Email Address</Form.Label>
                                <Form.Control
                                    type="email"
                                    placeholder=""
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
                                    placeholder=""
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className="py-3 rounded-3"
                                    style={{ background: 'rgba(255,255,255,0.6)' }}
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label className="fw-medium">Phone Number</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder=""
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    required
                                    className="py-3 rounded-3"
                                    style={{ background: 'rgba(255,255,255,0.6)' }}
                                />
                            </Form.Group>

                            <Form.Group className="mb-4">
                                <Form.Label className="fw-medium">I am a</Form.Label>
                                <Form.Select
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                    className="py-3 rounded-3"
                                    style={{ background: 'rgba(255,255,255,0.6)' }}
                                >
                                    <option value="student">Student</option>
                                    <option value="owner">PG Owner</option>
                                </Form.Select>
                            </Form.Group>

                            <Button
                                type="submit"
                                className="w-100 py-3 fw-bold rounded-3 border-0 shadow-sm"
                                style={{
                                    background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))'
                                }}
                            >
                                Sign Up
                            </Button>
                        </Form>

                        <div className="text-center mt-4">
                            <p className="text-muted small mb-0">
                                Already have an account?{' '}
                                <Link to="/login" className="text-primary-custom fw-bold text-decoration-none">
                                    Sign in
                                </Link>
                            </p>
                        </div>
                    </Card.Body>
                </Card>
            </Container>
        </div>
    );
};

export default Register;
