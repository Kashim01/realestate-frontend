import React from 'react';
import { Container, Row, Col, Card, Button, Carousel } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './Home.css';

// Import property images
import villaImg from '../assets/properties/villa.jpg';
import apartmentImg from '../assets/properties/apartment.jpg';
import cottageImg from '../assets/properties/cottage.jpg';

// Import testimonial images
import client1Img from '../assets/testimonials/client1.jpg';
import client2Img from '../assets/testimonials/client2.jpg';
import client3Img from '../assets/testimonials/client3.jpg';

// Carousel background images
const carouselImages = [villaImg, apartmentImg, cottageImg];

// Properties data with image imports
const properties = [
  {
    id: 1,
    title: "Luxury Villa",
    description: "A beautiful villa with sea view.",
    image: villaImg,
  },
  {
    id: 2,
    title: "Modern Apartment",
    description: "A modern apartment in the city center.",
    image: apartmentImg,
  },
  {
    id: 3,
    title: "Cozy Cottage",
    description: "A cozy cottage in the countryside.",
    image: cottageImg,
  }
];

// Testimonials data with image imports
const testimonials = [
  {
    name: "Emily Brown",
    feedback: "The team at Real Estate were incredibly helpful and professional. They helped us find our dream home!",
    image: client1Img,
  },
  {
    name: "Rahul Sen",
    feedback: "Very smooth process and the agent was super responsive.",
    image: client2Img,
  },
  {
    name: "Aditi Sharma",
    feedback: "Extremely satisfied with my new home and the support I received.",
    image: client3Img,
  }
];

const Home = () => {
  const featuredProperties = properties.slice(0, 3);

  return (
    <div>
      {/* Hero Section with Carousel Background */}
      <div
        className="hero-section"
        style={{
          position: "relative",
          minHeight: 380,
          marginTop: 0,
          marginBottom: 28,
          paddingTop: 0,
        }}
      >
        <Carousel
          controls={false}
          indicators={false}
          interval={2500}
          fade
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            zIndex: 0,
            top: 0,
            left: 0,
          }}
        >
          {carouselImages.map((img, idx) => (
            <Carousel.Item key={idx}>
              <div
                style={{
                  width: "100%",
                  height: "380px",
                  objectFit: "cover",
                  background: `url(${img}) center center / cover no-repeat`,
                  filter: "brightness(0.6)",
                }}
              />
            </Carousel.Item>
          ))}
        </Carousel>
        <Container
          className="text-center text-white"
          style={{
            position: "relative",
            zIndex: 1,
            paddingTop: 20,
            paddingBottom: 40,
            marginTop: 0,
          }}
        >
          <h1 style={{ fontWeight: 700, fontSize: "2.6rem", marginBottom: 14 }}>
            Welcome to Real Estate
          </h1>
          <p style={{ fontSize: "1.15rem" }}>
            Your dream home awaits. Discover a place you'll love to live.
          </p>
          <Button as={Link} to="/properties" variant="primary" size="lg">
            View All Properties
          </Button>
        </Container>
      </div>

      <Container className="my-5">
        <Row className="text-center mb-4">
          <Col>
            <h2>Find Your Perfect Home</h2>
            <p>
              We offer a wide range of properties to suit your needs and budget.
              Whether you are looking for a luxurious villa, a modern apartment, or a cozy cottage, we have something for everyone.
            </p>
          </Col>
        </Row>

        <Row className="mb-4">
          <Col>
            <h3>Featured Properties</h3>
            <Row>
              {featuredProperties.map(property => (
                <Col key={property.id} sm={12} md={6} lg={4} className="mb-4">
                  <Card className="property-card">
                    <Card.Img variant="top" src={property.image} />
                    <Card.Body>
                      <Card.Title>{property.title}</Card.Title>
                      <Card.Text>{property.description}</Card.Text>
                      <Button as={Link} to={`/properties/${property.id}`} variant="primary">More Details</Button>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>

        <Row className="mb-4">
          <Col>
            <h3>What Our Clients Say</h3>
            <Carousel>
              {testimonials.map((testimonial, index) => (
                <Carousel.Item key={index}>
                  <Card className="text-center">
                    <Card.Body>
                      <Card.Img
                        variant="top"
                        src={testimonial.image}
                        style={{
                          width: "100px",
                          height: "100px",
                          objectFit: "cover",
                          borderRadius: "50%",
                          margin: "0 auto 18px auto",
                          display: "block",
                          background: "#eee",
                        }}
                      />
                      <Card.Text className="blockquote mb-0">
                        "{testimonial.feedback}"
                      </Card.Text>
                      <footer className="blockquote-footer mt-2">
                        {testimonial.name}
                      </footer>
                    </Card.Body>
                  </Card>
                </Carousel.Item>
              ))}
            </Carousel>
          </Col>
        </Row>

        <Row className="mb-4">
          <Col>
            <h3>Why Choose Us</h3>
            <Row>
              <Col md={4} className="mb-4">
                <Card className="text-center">
                  <Card.Body>
                    <Card.Title>Experienced Agents</Card.Title>
                    <Card.Text>
                      Our agents have years of experience in the real estate market.
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={4} className="mb-4">
                <Card className="text-center">
                  <Card.Body>
                    <Card.Title>Customer Focused</Card.Title>
                    <Card.Text>
                      We prioritize our clients' needs and provide personalized service.
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={4} className="mb-4">
                <Card className="text-center">
                  <Card.Body>
                    <Card.Title>Wide Range of Properties</Card.Title>
                    <Card.Text>
                      We offer a diverse range of properties to suit all preferences and budgets.
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Home;
