import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Form } from 'react-bootstrap';
import { FaSearch, FaMapMarkerAlt, FaStar, FaRupeeSign } from 'react-icons/fa';

const Home = () => {
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [location, setLocation] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/properties');
        setProperties(data);
        setFilteredProperties(data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  const handleSearch = () => {
    let filtered = properties;

    if (location && location !== 'Choose Location') {
      filtered = filtered.filter(
        (property) => property.city.toLowerCase() === location.toLowerCase()
      );
    }

    if (maxPrice && maxPrice !== 'Max Price') {
      const price = parseInt(maxPrice.replace(/[^0-9]/g, ''));
      filtered = filtered.filter((property) => property.price <= price);
    }

    setFilteredProperties(filtered);
  };

  return (
    <div className="bg-light">
      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color), var(--accent-color))',
        padding: '80px 0 60px 0'
      }}>
        <Container className="text-center text-white">
          <h1 className="display-4 fw-bold mb-3">
            Find Your <span style={{
              background: 'linear-gradient(to right, #FCD34D, #FDE68A)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>Perfect Nest</span>
          </h1>
          <p className="lead mb-4 fs-5">
            Discover verified PG accommodations and flats across top cities in India
          </p>

          <Card className="mx-auto shadow-lg border-0" style={{ maxWidth: '900px', background: 'rgba(255,255,255,0.95)' }}>
            <Card.Body className="p-4">
              <Row className="g-3 align-items-end">
                <Col md={4}>
                  <Form.Group className="mb-0">
                    <div className="position-relative">
                      <FaMapMarkerAlt
                        className="position-absolute text-muted"
                        style={{
                          left: '12px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          zIndex: 10,
                          pointerEvents: 'none'
                        }}
                      />
                      <Form.Select
                        className="rounded-3 border-0 bg-light"
                        style={{ paddingLeft: '2.5rem', paddingTop: '0.5rem', paddingBottom: '0.5rem' }}
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                      >
                        <option>Choose Location</option>
                        <option value="Hyderabad">Hyderabad</option>
                        <option value="Bangalore">Bangalore</option>
                        <option value="Chennai">Chennai</option>
                      </Form.Select>
                    </div>
                  </Form.Group>
                </Col>

                <Col md={4}>
                  <Form.Group className="mb-0">
                    <div className="position-relative">
                      <FaRupeeSign
                        className="position-absolute text-muted"
                        style={{
                          left: '12px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          zIndex: 10,
                          pointerEvents: 'none'
                        }}
                      />
                      <Form.Select
                        className="rounded-3 border-0 bg-light"
                        style={{ paddingLeft: '2.5rem', paddingTop: '0.5rem', paddingBottom: '0.5rem' }}
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                      >
                        <option>Max Price</option>
                        <option value="10000">₹10,000</option>
                        <option value="20000">₹20,000</option>
                        <option value="30000">₹30,000</option>
                      </Form.Select>
                    </div>
                  </Form.Group>
                </Col>

                <Col md={4}>
                  <Button
                    variant="light"
                    className="w-100 fw-bold rounded-3 shadow-sm d-flex align-items-center justify-content-center gap-2"
                    style={{ paddingTop: '0.5rem', paddingBottom: '0.5rem' }}
                    onClick={handleSearch}
                  >
                    <FaSearch /> Search
                  </Button>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Container>
      </div>

      {/* Properties Grid */}
      <Container className="py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold border-start border-5 border-secondary ps-3 mb-0">
            Available Properties
          </h2>
          <span className="text-muted">{filteredProperties.length} listings</span>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : filteredProperties.length === 0 ? (
          <Card className="text-center py-5 border-0 shadow-sm">
            <Card.Body>
              <p className="text-muted fs-5 mb-3">No properties found matching your criteria.</p>
              <Button
                variant="primary"
                onClick={() => { setLocation(''); setMaxPrice(''); setFilteredProperties(properties) }}
              >
                Clear Filters
              </Button>
            </Card.Body>
          </Card>
        ) : (
          <Row xs={1} md={2} lg={3} className="g-4">
            {filteredProperties.map((property) => (
              <Col key={property._id}>
                <Card className="h-100 border-0 shadow-sm">
                  <div className="position-relative overflow-hidden" style={{ height: '220px' }}>
                    <Card.Img
                      variant="top"
                      src={property.images && property.images.length > 0 ? property.images[0] : 'https://via.placeholder.com/300'}
                      style={{ height: '100%', width: '100%', objectFit: 'cover' }}
                    />
                    <div className="position-absolute top-0 end-0 m-3">
                      <span className="badge bg-primary-custom px-3 py-2 text-uppercase fw-bold">
                        {property.type}
                      </span>
                    </div>
                    <div className="position-absolute bottom-0 start-0 m-3">
                      <span className="badge bg-dark bg-opacity-75 px-3 py-2 d-flex align-items-center gap-1">
                        <FaMapMarkerAlt size={12} /> {property.city}
                      </span>
                    </div>
                  </div>

                  <Card.Body className="p-3">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <Card.Title className="fw-bold mb-0 text-truncate flex-grow-1 me-2">
                        {property.title}
                      </Card.Title>
                      <div className="badge bg-warning text-dark px-2 py-2 d-flex align-items-center gap-1 flex-shrink-0">
                        <FaStar size={12} />
                        <span className="fw-bold small">{property.rating || 'New'}</span>
                      </div>
                    </div>

                    <Card.Text className="text-muted small mb-3" style={{ minHeight: '40px' }}>
                      {property.description?.substring(0, 80)}...
                    </Card.Text>

                    <div className="d-flex justify-content-between align-items-center pt-3 border-top">
                      <div>
                        <div className="text-muted small text-uppercase">Rent</div>
                        <div className="fw-bold fs-5 text-primary-custom d-flex align-items-baseline">
                          ₹{property.price.toLocaleString()}
                          <span className="fs-6 text-muted fw-normal ms-1">/mo</span>
                        </div>
                      </div>
                      <Button
                        as={Link}
                        to={`/property/${property._id}`}
                        variant="outline-primary"
                        size="sm"
                        className="rounded-3 fw-semibold px-3"
                      >
                        Details
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </div>
  );
};

export default Home;
