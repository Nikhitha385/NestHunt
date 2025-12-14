import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { FaMapMarkerAlt, FaStar, FaBed, FaUserFriends, FaCheckCircle, FaWifi, FaSnowflake, FaUtensils, FaParking } from 'react-icons/fa';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const PropertyDetails = () => {
    const { id } = useParams();
    const [property, setProperty] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProperty = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/properties/${id}`);
                setProperty(data);
                setLoading(false);
            } catch (error) {
                console.error(error);
                setLoading(false);
            }
        };

        fetchProperty();
    }, [id]);

    if (loading) return (
        <div className="min-vh-100 d-flex justify-content-center align-items-center bg-light">
            <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
                <span className="visually-hidden">Loading...</span>
            </div>
        </div>
    );

    if (!property) return <div className="text-center py-5 fs-4 text-muted">Property not found</div>;

    const getFacilityIcon = (facility) => {
        const lower = facility.toLowerCase();
        if (lower.includes('wifi')) return <FaWifi />;
        if (lower.includes('ac') || lower.includes('cool')) return <FaSnowflake />;
        if (lower.includes('food') || lower.includes('mess')) return <FaUtensils />;
        if (lower.includes('parking')) return <FaParking />;
        return <FaCheckCircle />;
    };

    // Default coordinates if not provided
    const position = property.location ? [property.location.lat, property.location.lng] : [17.385, 78.4867];

    return (
        <div className="bg-light">
            {/* Hero Image */}
            <div style={{ height: '400px', overflow: 'hidden', position: 'relative' }}>
                <img
                    src={property.images && property.images.length > 0 ? property.images[0] : 'https://via.placeholder.com/1200x400'}
                    alt={property.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)'
                }} />
                <div className="position-absolute bottom-0 start-0 end-0 p-4">
                    <Container>
                        <div className="d-flex gap-2 mb-3 flex-wrap">
                            <Badge bg="primary" className="px-3 py-2 text-uppercase fw-bold">{property.type}</Badge>
                            <Badge bg="secondary" className="px-3 py-2 text-uppercase fw-bold">{property.gender}</Badge>
                        </div>
                        <h1 className="text-white display-5 fw-bold mb-2">{property.title}</h1>
                        <p className="text-white fs-6 mb-0 d-flex align-items-center gap-2">
                            <FaMapMarkerAlt /> {property.address}, {property.city}</p>
                    </Container>
                </div>
            </div>

            <Container className="py-4">
                <Row className="g-4">
                    {/* Main Content */}
                    <Col lg={8}>
                        {/* Description Card */}
                        <Card className="border-0 shadow-sm mb-4">
                            <Card.Body className="p-4">
                                <div className="d-flex justify-content-between align-items-start mb-4 flex-wrap gap-3">
                                    <h2 className="fw-bold mb-0">About this place</h2>
                                    <div className="bg-warning bg-opacity-10 border border-warning rounded-3 px-3 py-2">
                                        <div className="d-flex align-items-center gap-2">
                                            <FaStar className="text-warning" size={18} />
                                            <span className="fw-bold fs-5">{property.rating || 'New'}</span>
                                            <span className="text-muted small">({property.numReviews} reviews)</span>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-muted lh-lg">{property.description}</p>

                                <Row className="g-3 mt-3">
                                    <Col xs={6} md={4}>
                                        <div className="bg-light p-3 rounded-3 text-center">
                                            <div className="d-flex flex-column align-items-center">
                                                <FaBed className="text-primary-custom mb-2" size={24} />
                                                <div className="small fw-medium">Furnished</div>
                                            </div>
                                        </div>
                                    </Col>
                                    <Col xs={6} md={4}>
                                        <div className="bg-light p-3 rounded-3 text-center">
                                            <div className="d-flex flex-column align-items-center">
                                                <FaUserFriends style={{ color: 'var(--secondary-color)' }} className="mb-2" size={24} />
                                                <div className="small fw-medium">{property.gender}</div>
                                            </div>
                                        </div>
                                    </Col>
                                </Row>
                            </Card.Body>
                        </Card>

                        {/* Facilities */}
                        <Card className="border-0 shadow-sm mb-4">
                            <Card.Body className="p-4">
                                <h2 className="fw-bold mb-4">Amenities</h2>
                                <Row className="g-3">
                                    {property.facilities && property.facilities.map((facility, index) => (
                                        <Col key={index} sm={6}>
                                            <div className="d-flex align-items-center gap-3 p-2 rounded-3">
                                                <div className="text-primary-custom fs-5 flex-shrink-0 d-flex align-items-center">
                                                    {getFacilityIcon(facility)}
                                                </div>
                                                <span className="fw-medium">{facility}</span>
                                            </div>
                                        </Col>
                                    ))}
                                </Row>
                            </Card.Body>
                        </Card>

                        {/* Location with Interactive Map */}
                        <Card className="border-0 shadow-sm mb-4">
                            <Card.Body className="p-4">
                                <h2 className="fw-bold mb-4">Location</h2>
                                <div style={{ height: '400px', borderRadius: '12px', overflow: 'hidden' }}>
                                    <MapContainer
                                        center={position}
                                        zoom={15}
                                        style={{ height: '100%', width: '100%' }}
                                        scrollWheelZoom={false}
                                    >
                                        <TileLayer
                                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                        />
                                        <Marker position={position}>
                                            <Popup>
                                                <strong>{property.title}</strong><br />
                                                {property.address}, {property.city}
                                            </Popup>
                                        </Marker>
                                    </MapContainer>
                                </div>
                                <div className="mt-3 text-muted small">
                                    <FaMapMarkerAlt className="me-2" />
                                    Powered by OpenStreetMap
                                </div>
                            </Card.Body>
                        </Card>

                        {/* Reviews */}
                        <Card className="border-0 shadow-sm mb-4">
                            <Card.Body className="p-4">
                                <h2 className="fw-bold mb-4">Reviews</h2>
                                {property.reviews && property.reviews.length > 0 ? (
                                    <div>
                                        {property.reviews.map((review, index) => (
                                            <div key={review._id} className={`pb-4 ${index < property.reviews.length - 1 ? 'mb-4 border-bottom' : ''}`}>
                                                <div className="d-flex justify-content-between align-items-start mb-3 flex-wrap gap-2">
                                                    <div className="d-flex align-items-center gap-3">
                                                        <div className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold"
                                                            style={{
                                                                width: '40px',
                                                                height: '40px',
                                                                minWidth: '40px',
                                                                background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))'
                                                            }}>
                                                            {review.name.charAt(0)}
                                                        </div>
                                                        <span className="fw-bold">{review.name}</span>
                                                    </div>
                                                    <div className="d-flex align-items-center gap-1 text-warning">
                                                        {[...Array(5)].map((_, i) => (
                                                            <FaStar key={i} size={14} className={i < review.rating ? "text-warning" : "text-muted opacity-25"} />
                                                        ))}
                                                    </div>
                                                </div>
                                                <p className="text-muted mb-0 ms-5 ps-2">{review.comment}</p>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-4 bg-light rounded-3">
                                        <p className="text-muted mb-0">No reviews yet. Be the first to review!</p>
                                    </div>
                                )}
                            </Card.Body>
                        </Card>
                    </Col>

                    {/* Sidebar Booking Card */}
                    <Col lg={4}>
                        <div className="sticky-lg-top" style={{ top: '100px' }}>
                            <Card className="border-0 shadow-lg">
                                <Card.Body className="p-4">
                                    <div className="mb-4">
                                        <div className="text-muted small text-uppercase mb-1">Price</div>
                                        <div className="d-flex align-items-baseline gap-1">
                                            <span className="display-6 fw-bold text-primary-custom">₹{property.price.toLocaleString()}</span>
                                            <span className="text-muted">/ month</span>
                                        </div>
                                    </div>

                                    <div className="mb-4">
                                        <div className="bg-light rounded-3 p-3 mb-3">
                                            <div className="small text-muted mb-1">Security Deposit</div>
                                            <div className="fw-bold">₹{(property.price * 2).toLocaleString()}</div>
                                        </div>
                                        <div className="bg-light rounded-3 p-3">
                                            <div className="small text-muted mb-1">Notice Period</div>
                                            <div className="fw-bold">30 Days</div>
                                        </div>
                                    </div>

                                    <Button
                                        className="w-100 py-3 fw-bold rounded-3 border-0 shadow-sm mb-3"
                                        style={{ background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))' }}
                                    >
                                        Book Now
                                    </Button>

                                    <Button
                                        variant="outline-primary"
                                        className="w-100 py-3 fw-bold rounded-3"
                                    >
                                        Contact Owner
                                    </Button>

                                    <p className="text-center text-muted small mt-3 mb-0">
                                        No booking fees • 100% Verified
                                    </p>
                                </Card.Body>
                            </Card>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default PropertyDetails;
