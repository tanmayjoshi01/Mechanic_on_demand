import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Modal, Form } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';
import { bookingsAPI, mechanicsAPI } from '../services/api';
import BookingCard from './BookingCard';

const CustomerDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [mechanics, setMechanics] = useState([]);
  const [filteredMechanics, setFilteredMechanics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [locationFilter, setLocationFilter] = useState('');
  const [formData, setFormData] = useState({
    mechanicId: '',
    serviceType: '',
    issueDescription: '',
    scheduledDate: '',
    customerAddress: '',
    customerPhone: '',
    estimatedDuration: 60
  });

  useEffect(() => {
    fetchBookings();
    fetchMechanics();
  }, []);

  const fetchBookings = async () => {
    try {
      const result = await bookingsAPI.getByCustomer();
      if (result.success) {
        setBookings(result.data);
      } else {
        toast.error('Failed to fetch bookings');
      }
    } catch (error) {
      toast.error('Failed to fetch bookings');
    }
  };

  const fetchMechanics = async () => {
    try {
      const result = await mechanicsAPI.getAll();
      if (result.success) {
        setMechanics(result.data);
        setFilteredMechanics(result.data);
      } else {
        toast.error('Failed to fetch mechanics. Please make sure mechanics are registered.');
      }
    } catch (error) {
      console.error('Error fetching mechanics:', error);
      toast.error('Failed to fetch mechanics. Please make sure mechanics are registered.');
    } finally {
      setLoading(false);
    }
  };

  const filterMechanicsByLocation = (location) => {
    setLocationFilter(location);
    if (!location.trim()) {
      setFilteredMechanics(mechanics);
    } else {
      // For now, we'll filter by name/email since we don't have location data
      // In a real app, you'd filter by actual location data
      const filtered = mechanics.filter(mechanic => 
        mechanic.name.toLowerCase().includes(location.toLowerCase()) ||
        mechanic.email.toLowerCase().includes(location.toLowerCase())
      );
      setFilteredMechanics(filtered);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Convert the datetime-local string to ISO format for the backend
      const bookingData = {
        ...formData,
        mechanicId: parseInt(formData.mechanicId), // Convert string to number
        scheduledDate: new Date(formData.scheduledDate).toISOString()
      };
      
      const result = await bookingsAPI.create(bookingData);
      
      if (result.success) {
        setBookings([result.data, ...bookings]);
        setShowModal(false);
        setFormData({
          mechanicId: '',
          serviceType: '',
          issueDescription: '',
          scheduledDate: '',
          customerAddress: '',
          customerPhone: '',
          estimatedDuration: 60
        });
        toast.success('Booking created successfully!');
      } else {
        toast.error(result.error || 'Failed to create booking');
      }
    } catch (error) {
      console.error('Booking creation error:', error);
      toast.error('Failed to create booking');
    }
  };

  const handleCancelBooking = async (bookingId) => {
    try {
      const result = await bookingsAPI.cancel(bookingId);
      if (result.success) {
        setBookings(bookings.map(booking => 
          booking.id === bookingId ? result.data : booking
        ));
        toast.success('Booking cancelled successfully!');
      } else {
        toast.error(result.error || 'Failed to cancel booking');
      }
    } catch (error) {
      toast.error('Failed to cancel booking');
    }
  };

  if (loading) {
    return (
      <Container className="mt-4">
        <div className="d-flex justify-content-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Row>
        <Col>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>Customer Dashboard</h2>
            <Button variant="primary" onClick={() => setShowModal(true)}>
              📝 Create New Booking
            </Button>
          </div>

          <Row>
            <Col md={8}>
              <h4>Your Bookings ({bookings.length})</h4>
              {bookings.length === 0 ? (
                <Card>
                  <Card.Body className="text-center">
                    <p className="text-muted">No bookings yet. Create your first booking!</p>
                  </Card.Body>
                </Card>
              ) : (
                bookings.map(booking => (
                  <BookingCard
                    key={booking.id}
                    booking={booking}
                    onCancel={handleCancelBooking}
                    userRole="CUSTOMER"
                  />
                ))
              )}
            </Col>

            <Col md={4}>
              <Card className="mb-3">
                <Card.Header>
                  <h5>Find Mechanics</h5>
                </Card.Header>
                <Card.Body>
                  <Form.Group className="mb-3">
                    <Form.Label>Filter by Location/Name</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter city, pincode, or mechanic name..."
                      value={locationFilter}
                      onChange={(e) => filterMechanicsByLocation(e.target.value)}
                    />
                  </Form.Group>
                  
                  {filteredMechanics.length > 0 ? (
                    <div>
                      <h6>Available Mechanics ({filteredMechanics.length})</h6>
                      {filteredMechanics.map(mechanic => (
                        <div key={mechanic.id} className="border-bottom py-2">
                          <strong>{mechanic.name}</strong>
                          <br />
                          <small className="text-muted">{mechanic.email}</small>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center text-muted">
                      <p>No mechanics found</p>
                      <small>Try registering a mechanic first</small>
                    </div>
                  )}
                </Card.Body>
              </Card>

              <Card>
                <Card.Header>
                  <h5>Quick Stats</h5>
                </Card.Header>
                <Card.Body>
                  <p><strong>Total Bookings:</strong> {bookings.length}</p>
                  <p><strong>Pending:</strong> {bookings.filter(b => b.status === 'PENDING').length}</p>
                  <p><strong>Completed:</strong> {bookings.filter(b => b.status === 'COMPLETED').length}</p>
                  <p><strong>Available Mechanics:</strong> {mechanics.length}</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>

      {/* Create Booking Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Create New Booking</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Select Mechanic</Form.Label>
                  <Form.Select
                    name="mechanicId"
                    value={formData.mechanicId}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Choose a mechanic...</option>
                    {filteredMechanics.map(mechanic => (
                      <option key={mechanic.id} value={mechanic.id}>
                        {mechanic.name} - {mechanic.email}
                      </option>
                    ))}
                  </Form.Select>
                  {filteredMechanics.length === 0 && (
                    <Form.Text className="text-muted">
                      No mechanics available. Please register a mechanic first.
                    </Form.Text>
                  )}
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Service Type</Form.Label>
                  <Form.Control
                    type="text"
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleInputChange}
                    placeholder="e.g., Engine Repair, Brake Service"
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Scheduled Date & Time</Form.Label>
                  <Form.Control
                    type="datetime-local"
                    name="scheduledDate"
                    value={formData.scheduledDate}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Estimated Duration (minutes)</Form.Label>
                  <Form.Control
                    type="number"
                    name="estimatedDuration"
                    value={formData.estimatedDuration}
                    onChange={handleInputChange}
                    min="30"
                    max="480"
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Issue Description</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    name="issueDescription"
                    value={formData.issueDescription}
                    onChange={handleInputChange}
                    placeholder="Describe the issue with your vehicle..."
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Address</Form.Label>
                  <Form.Control
                    type="text"
                    name="customerAddress"
                    value={formData.customerAddress}
                    onChange={handleInputChange}
                    placeholder="Your address where service is needed"
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Phone Number</Form.Label>
                  <Form.Control
                    type="tel"
                    name="customerPhone"
                    value={formData.customerPhone}
                    onChange={handleInputChange}
                    placeholder="Your contact number"
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit}>
            Create Booking
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default CustomerDashboard;
