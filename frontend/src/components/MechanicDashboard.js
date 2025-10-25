import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Modal, Form } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';
import axios from 'axios';
import BookingCard from './BookingCard';

const MechanicDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [updateData, setUpdateData] = useState({
    status: '',
    actualDuration: '',
    totalCost: ''
  });

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get('http://localhost:8081/api/mechanics/bookings', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        }
      });
      setBookings(response.data);
    } catch (error) {
      toast.error('Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = (bookingId, newStatus) => {
    const booking = bookings.find(b => b.id === bookingId);
    setSelectedBooking(booking);
    setUpdateData({
      status: newStatus,
      actualDuration: booking.actualDuration || '',
      totalCost: booking.totalCost || ''
    });
    setShowUpdateModal(true);
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await axios.put(
        `/api/mechanics/bookings/${selectedBooking.id}/status`,
        updateData
      );
      
      setBookings(bookings.map(booking => 
        booking.id === selectedBooking.id ? response.data : booking
      ));
      
      setShowUpdateModal(false);
      setSelectedBooking(null);
      toast.success('Booking status updated successfully!');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to update booking');
    }
  };

  const handleInputChange = (e) => {
    setUpdateData({
      ...updateData,
      [e.target.name]: e.target.value
    });
  };

  const getStatusStats = () => {
    const stats = {
      PENDING: 0,
      ACCEPTED: 0,
      ON_THE_WAY: 0,
      COMPLETED: 0,
      CANCELLED: 0
    };
    
    bookings.forEach(booking => {
      stats[booking.status]++;
    });
    
    return stats;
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

  const stats = getStatusStats();

  return (
    <Container className="mt-4">
      <Row>
        <Col>
          <h2 className="mb-4">Mechanic Dashboard</h2>

          <Row>
            <Col md={8}>
              <h4>Your Bookings ({bookings.length})</h4>
              {bookings.length === 0 ? (
                <Card>
                  <Card.Body className="text-center">
                    <p className="text-muted">No bookings assigned yet.</p>
                  </Card.Body>
                </Card>
              ) : (
                bookings.map(booking => (
                  <BookingCard
                    key={booking.id}
                    booking={booking}
                    onStatusUpdate={handleStatusUpdate}
                    userRole="MECHANIC"
                  />
                ))
              )}
            </Col>

            <Col md={4}>
              <Card className="mb-3">
                <Card.Header>
                  <h5>Booking Statistics</h5>
                </Card.Header>
                <Card.Body>
                  <p><strong>Total Bookings:</strong> {bookings.length}</p>
                  <p><strong>Pending:</strong> {stats.PENDING}</p>
                  <p><strong>Accepted:</strong> {stats.ACCEPTED}</p>
                  <p><strong>On the Way:</strong> {stats.ON_THE_WAY}</p>
                  <p><strong>Completed:</strong> {stats.COMPLETED}</p>
                  <p><strong>Cancelled:</strong> {stats.CANCELLED}</p>
                </Card.Body>
              </Card>

              <Card>
                <Card.Header>
                  <h5>Quick Actions</h5>
                </Card.Header>
                <Card.Body>
                  <Button 
                    variant="success" 
                    className="w-100 mb-2"
                    onClick={() => fetchBookings()}
                  >
                    🔄 Refresh Bookings
                  </Button>
                  <small className="text-muted">
                    Real-time notifications will appear as toast messages when customers create or update bookings.
                  </small>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>

      {/* Update Status Modal */}
      <Modal show={showUpdateModal} onHide={() => setShowUpdateModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Update Booking Status</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedBooking && (
            <div className="mb-3">
              <h6>Booking #{selectedBooking.id}</h6>
              <p><strong>Service:</strong> {selectedBooking.serviceType}</p>
              <p><strong>Customer:</strong> {selectedBooking.customerName}</p>
            </div>
          )}
          
          <Form onSubmit={handleUpdateSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Status</Form.Label>
              <Form.Select
                name="status"
                value={updateData.status}
                onChange={handleInputChange}
                required
              >
                <option value="">Select status...</option>
                <option value="ACCEPTED">Accepted</option>
                <option value="ON_THE_WAY">On the Way</option>
                <option value="COMPLETED">Completed</option>
              </Form.Select>
            </Form.Group>

            {updateData.status === 'COMPLETED' && (
              <>
                <Form.Group className="mb-3">
                  <Form.Label>Actual Duration (minutes)</Form.Label>
                  <Form.Control
                    type="number"
                    name="actualDuration"
                    value={updateData.actualDuration}
                    onChange={handleInputChange}
                    min="1"
                    placeholder="Enter actual duration"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Total Cost ($)</Form.Label>
                  <Form.Control
                    type="number"
                    name="totalCost"
                    value={updateData.totalCost}
                    onChange={handleInputChange}
                    min="0"
                    step="0.01"
                    placeholder="Enter total cost"
                  />
                </Form.Group>
              </>
            )}
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowUpdateModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleUpdateSubmit}>
            Update Status
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default MechanicDashboard;
