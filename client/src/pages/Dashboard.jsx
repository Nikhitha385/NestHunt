import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';

const Dashboard = () => {
    const [properties, setProperties] = useState([]);
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('userInfo')));
    const navigate = useNavigate();

    // Form State
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [address, setAddress] = useState('');
    const [city, setCity] = useState('');
    const [price, setPrice] = useState('');
    const [type, setType] = useState('PG');
    const [gender, setGender] = useState('Unisex');
    const [facilities, setFacilities] = useState('');
    const [image, setImage] = useState('');

    useEffect(() => {
        if (!user || user.role !== 'owner') {
            navigate('/');
        } else {
            const fetchProperties = async () => {
                try {
                    const { data } = await axios.get('http://localhost:5000/api/properties');
                    const myProperties = data.filter(p => p.owner === user._id);
                    setProperties(myProperties);
                } catch (error) {
                    console.error(error);
                }
            };
            fetchProperties();
        }
    }, [user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`,
                },
            };

            const newProperty = {
                title,
                description,
                address,
                city,
                price: Number(price),
                type,
                gender,
                facilities: facilities.split(',').map((f) => f.trim()),
                images: [image],
            };

            const { data } = await axios.post(
                'http://localhost:5000/api/properties',
                newProperty,
                config
            );

            setProperties([...properties, data]);
            // Reset form
            setTitle('');
            setDescription('');
            setAddress('');
            setCity('');
            setPrice('');
            setFacilities('');
            setImage('');
        } catch (error) {
            console.error(error);
            alert('Error creating property');
        }
    };

    return (
        <Container className="py-5">
            <h1 className="display-5 fw-bold text-primary-custom mb-5">Owner Dashboard</h1>

            <Row className="g-4">
                {/* Add Property Form */}
                <Col lg={4}>
                    <Card className="border-0 shadow-sm sticky-top" style={{ top: '100px' }}>
                        <Card.Body className="p-4">
                            <h2 className="h5 fw-bold text-primary-custom mb-4">Add New Property</h2>
                            <Form onSubmit={handleSubmit}>
                                <Form.Group className="mb-3">
                                    <Form.Label className="fw-medium small">Title</Form.Label>
                                    <Form.Control
                                        type="text"
                                        required
                                        className="rounded-3"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label className="fw-medium small">Description</Form.Label>
                                    <Form.Control
                                        as="textarea"
                                        rows={3}
                                        required
                                        className="rounded-3"
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label className="fw-medium small">Address</Form.Label>
                                    <Form.Control
                                        type="text"
                                        required
                                        className="rounded-3"
                                        value={address}
                                        onChange={(e) => setAddress(e.target.value)}
                                    />
                                </Form.Group>

                                <Row className="g-3 mb-3">
                                    <Col>
                                        <Form.Label className="fw-medium small">City</Form.Label>
                                        <Form.Control
                                            type="text"
                                            required
                                            className="rounded-3"
                                            value={city}
                                            onChange={(e) => setCity(e.target.value)}
                                        />
                                    </Col>
                                    <Col>
                                        <Form.Label className="fw-medium small">Price</Form.Label>
                                        <Form.Control
                                            type="number"
                                            required
                                            className="rounded-3"
                                            value={price}
                                            onChange={(e) => setPrice(e.target.value)}
                                        />
                                    </Col>
                                </Row>

                                <Row className="g-3 mb-3">
                                    <Col>
                                        <Form.Label className="fw-medium small">Type</Form.Label>
                                        <Form.Select
                                            className="rounded-3"
                                            value={type}
                                            onChange={(e) => setType(e.target.value)}
                                        >
                                            <option value="PG">PG</option>
                                            <option value="1BHK">1BHK</option>
                                            <option value="2BHK">2BHK</option>
                                            <option value="Studio">Studio</option>
                                        </Form.Select>
                                    </Col>
                                    <Col>
                                        <Form.Label className="fw-medium small">Gender</Form.Label>
                                        <Form.Select
                                            className="rounded-3"
                                            value={gender}
                                            onChange={(e) => setGender(e.target.value)}
                                        >
                                            <option value="Unisex">Unisex</option>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                        </Form.Select>
                                    </Col>
                                </Row>

                                <Form.Group className="mb-3">
                                    <Form.Label className="fw-medium small">Facilities (comma separated)</Form.Label>
                                    <Form.Control
                                        type="text"
                                        className="rounded-3"
                                        value={facilities}
                                        onChange={(e) => setFacilities(e.target.value)}
                                        placeholder="WiFi, AC, Food..."
                                    />
                                </Form.Group>

                                <Form.Group className="mb-4">
                                    <Form.Label className="fw-medium small">Image URL</Form.Label>
                                    <Form.Control
                                        type="text"
                                        className="rounded-3"
                                        value={image}
                                        onChange={(e) => setImage(e.target.value)}
                                        placeholder="https://..."
                                    />
                                </Form.Group>

                                <Button
                                    type="submit"
                                    className="w-100 py-3 fw-bold rounded-3 border-0"
                                    style={{ background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))' }}
                                >
                                    Add Property
                                </Button>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>

                {/* My Properties List */}
                <Col lg={8}>
                    <h2 className="h5 fw-bold text-primary-custom mb-4">My Properties</h2>
                    {properties.length === 0 ? (
                        <Card className="border-0 shadow-sm text-center py-5">
                            <Card.Body>
                                <p className="text-muted mb-0">No properties listed yet.</p>
                            </Card.Body>
                        </Card>
                    ) : (
                        <div className="d-flex flex-column gap-3">
                            {properties.map((property) => (
                                <Card key={property._id} className="border-0 shadow-sm">
                                    <Card.Body className="p-3">
                                        <Row className="g-3">
                                            <Col xs="auto">
                                                <img
                                                    src={property.images[0] || 'https://via.placeholder.com/150'}
                                                    alt={property.title}
                                                    className="rounded-3"
                                                    style={{ width: '120px', height: '120px', objectFit: 'cover' }}
                                                />
                                            </Col>
                                            <Col>
                                                <h3 className="h6 fw-bold text-primary-custom mb-2">{property.title}</h3>
                                                <p className="text-muted small mb-2">{property.address}, {property.city}</p>
                                                <p className="fw-bold mb-2" style={{ color: 'var(--accent-color)' }}>₹{property.price}</p>
                                                <div className="small text-muted">
                                                    {property.type} • {property.gender}
                                                </div>
                                            </Col>
                                        </Row>
                                    </Card.Body>
                                </Card>
                            ))}
                        </div>
                    )}
                </Col>
            </Row>
        </Container>
    );
};

export default Dashboard;
