import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="bg-primary text-white text-center py-5 mb-0">
        <Container>
          <h1 className="display-4">🔧 Mechanic On Demand</h1>
          <p className="lead">
            Get professional automotive services delivered to your doorstep
          </p>
          <p>
            Fast, reliable, and convenient mechanic services when you need them most.
          </p>
          <div className="mt-4">
            <Button variant="light" size="lg" className="me-3" as={Link} to="/register">
              Get Started
            </Button>
            <Button variant="outline-light" size="lg" as={Link} to="/login">
              Sign In
            </Button>
          </div>
        </Container>
      </div>

      {/* Features Section */}
      <Container className="py-5">
        <Row className="text-center mb-5">
          <Col>
            <h2>Why Choose Mechanic On Demand?</h2>
            <p className="text-muted">Professional automotive services made simple</p>
          </Col>
        </Row>

        <Row>
          <Col md={4} className="mb-4">
            <Card className="h-100 text-center border-0 shadow-sm">
              <Card.Body>
                <div className="display-4 mb-3">🚗</div>
                <Card.Title>Mobile Service</Card.Title>
                <Card.Text>
                  Our certified mechanics come to your location - home, office, or anywhere convenient for you.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4} className="mb-4">
            <Card className="h-100 text-center border-0 shadow-sm">
              <Card.Body>
                <div className="display-4 mb-3">⚡</div>
                <Card.Title>Fast Response</Card.Title>
                <Card.Text>
                  Get help quickly with our rapid response system. Most services completed within 1-2 hours.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4} className="mb-4">
            <Card className="h-100 text-center border-0 shadow-sm">
              <Card.Body>
                <div className="display-4 mb-3">🛡️</div>
                <Card.Title>Trusted & Insured</Card.Title>
                <Card.Text>
                  All our mechanics are certified, background-checked, and fully insured for your peace of mind.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Services Section */}
      <div className="bg-light py-5">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2>Our Services</h2>
              <p className="text-muted">Comprehensive automotive solutions</p>
            </Col>
          </Row>

          <Row>
            <Col md={6} className="mb-3">
              <Card className="border-0">
                <Card.Body>
                  <h5>🔧 General Maintenance</h5>
                  <ul className="list-unstyled">
                    <li>• Oil Changes</li>
                    <li>• Brake Service</li>
                    <li>• Tire Rotation</li>
                    <li>• Battery Replacement</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>

            <Col md={6} className="mb-3">
              <Card className="border-0">
                <Card.Body>
                  <h5>🚨 Emergency Repairs</h5>
                  <ul className="list-unstyled">
                    <li>• Jump Start Service</li>
                    <li>• Flat Tire Repair</li>
                    <li>• Lockout Service</li>
                    <li>• Engine Diagnostics</li>
                  </ul>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>

      {/* How It Works Section */}
      <Container className="py-5">
        <Row className="text-center mb-5">
          <Col>
            <h2>How It Works</h2>
            <p className="text-muted">Simple steps to get your car serviced</p>
          </Col>
        </Row>

        <Row>
          <Col md={4} className="text-center mb-4">
            <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                 style={{width: '60px', height: '60px'}}>
              <span className="h4 mb-0">1</span>
            </div>
            <h5>Book Service</h5>
            <p>Select your service type and schedule a convenient time</p>
          </Col>

          <Col md={4} className="text-center mb-4">
            <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                 style={{width: '60px', height: '60px'}}>
              <span className="h4 mb-0">2</span>
            </div>
            <h5>Mechanic Arrives</h5>
            <p>Our certified mechanic comes to your location</p>
          </Col>

          <Col md={4} className="text-center mb-4">
            <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                 style={{width: '60px', height: '60px'}}>
              <span className="h4 mb-0">3</span>
            </div>
            <h5>Service Complete</h5>
            <p>Get your car serviced and pay securely online</p>
          </Col>
        </Row>
      </Container>

      {/* CTA Section */}
      <div className="bg-primary text-white py-5">
        <Container className="text-center">
          <h3>Ready to Get Started?</h3>
          <p className="lead">Join thousands of satisfied customers</p>
          <Button variant="light" size="lg" as={Link} to="/register">
            Sign Up Now
          </Button>
        </Container>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white py-4">
        <Container>
          <Row>
            <Col md={6}>
              <h5>🔧 Mechanic On Demand</h5>
              <p className="text-muted">Professional automotive services delivered to your doorstep.</p>
            </Col>
            <Col md={6} className="text-md-end">
              <p className="text-muted mb-0">
                © 2025 Mechanic On Demand. All rights reserved.
              </p>
            </Col>
          </Row>
        </Container>
      </footer>
    </div>
  );
};

export default HomePage;
