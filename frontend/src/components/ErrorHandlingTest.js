import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Alert } from 'react-bootstrap';

const ErrorHandlingTest = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const testValidLogin = async () => {
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      const response = await fetch('http://localhost:8081/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: 'john@test.com',
          password: 'password123'
        })
      });
      
      if (response.ok) {
        setSuccess('Valid Login: Success!');
      } else {
        const errorData = await response.json();
        setError(`Valid Login: ${errorData.error}`);
      }
    } catch (err) {
      setError(`Valid Login: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const testInvalidLogin = async () => {
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      const response = await fetch('http://localhost:8081/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: 'wrong@email.com',
          password: 'wrongpassword'
        })
      });
      
      if (response.ok) {
        setSuccess('Invalid Login: Unexpected success!');
      } else {
        const errorData = await response.json();
        setError(`Invalid Login: ${errorData.error}`);
      }
    } catch (err) {
      setError(`Invalid Login: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const testDuplicateRegistration = async () => {
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      const response = await fetch('http://localhost:8081/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: 'Test User',
          email: 'john@test.com',
          password: 'password123',
          role: 'CUSTOMER'
        })
      });
      
      if (response.ok) {
        setSuccess('Duplicate Registration: Unexpected success!');
      } else {
        const errorData = await response.json();
        setError(`Duplicate Registration: ${errorData.error}`);
      }
    } catch (err) {
      setError(`Duplicate Registration: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const testUnauthorizedAccess = async () => {
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      const response = await fetch('http://localhost:8081/api/mechanics');
      
      if (response.ok) {
        setSuccess('Unauthorized Access: Unexpected success!');
      } else {
        setError(`Unauthorized Access: ${response.status} ${response.statusText}`);
      }
    } catch (err) {
      setError(`Unauthorized Access: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="mt-5">
      <Row>
        <Col>
          <Card>
            <Card.Header>
              <h3>🔧 Error Handling Test Suite</h3>
            </Card.Header>
            <Card.Body>
              {loading && <div className="text-center"><p>Running test...</p></div>}
              
              {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}
              {success && <Alert variant="success" dismissible onClose={() => setSuccess('')}>{success}</Alert>}

              <div className="mb-4">
                <h5>Available Tests:</h5>
                <Row>
                  <Col md={6} className="mb-2">
                    <Button
                      variant="outline-primary"
                      onClick={testValidLogin}
                      disabled={loading}
                      className="w-100"
                    >
                      Valid Login
                    </Button>
                  </Col>
                  <Col md={6} className="mb-2">
                    <Button
                      variant="outline-danger"
                      onClick={testInvalidLogin}
                      disabled={loading}
                      className="w-100"
                    >
                      Invalid Login
                    </Button>
                  </Col>
                  <Col md={6} className="mb-2">
                    <Button
                      variant="outline-warning"
                      onClick={testDuplicateRegistration}
                      disabled={loading}
                      className="w-100"
                    >
                      Duplicate Registration
                    </Button>
                  </Col>
                  <Col md={6} className="mb-2">
                    <Button
                      variant="outline-secondary"
                      onClick={testUnauthorizedAccess}
                      disabled={loading}
                      className="w-100"
                    >
                      Unauthorized Access
                    </Button>
                  </Col>
                </Row>
              </div>

              <div className="mt-4">
                <Alert variant="info">
                  <strong>Instructions:</strong> Click each button to test different error scenarios. 
                  Make sure your backend is running on port 8081.
                </Alert>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ErrorHandlingTest;