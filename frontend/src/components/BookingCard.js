import React from 'react';
import { Card, Badge, Button, Row, Col } from 'react-bootstrap';

const BookingCard = ({ booking, onStatusUpdate, onCancel, userRole }) => {
  const getStatusVariant = (status) => {
    switch (status) {
      case 'PENDING': return 'warning';
      case 'ACCEPTED': return 'info';
      case 'ON_THE_WAY': return 'primary';
      case 'COMPLETED': return 'success';
      case 'CANCELLED': return 'danger';
      default: return 'secondary';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  const formatCurrency = (amount) => {
    return amount ? `$${amount.toFixed(2)}` : 'TBD';
  };

  const canCancel = () => {
    return userRole === 'CUSTOMER' && booking.status === 'PENDING';
  };

  const canUpdateStatus = () => {
    return userRole === 'MECHANIC' && 
           ['PENDING', 'ACCEPTED', 'ON_THE_WAY'].includes(booking.status);
  };

  const getNextStatus = () => {
    switch (booking.status) {
      case 'PENDING': return 'ACCEPTED';
      case 'ACCEPTED': return 'ON_THE_WAY';
      case 'ON_THE_WAY': return 'COMPLETED';
      default: return null;
    }
  };

  return (
    <Card className="mb-3">
      <Card.Header className="d-flex justify-content-between align-items-center">
        <h6 className="mb-0">Booking #{booking.id}</h6>
        <Badge bg={getStatusVariant(booking.status)}>
          {booking.status.replace('_', ' ')}
        </Badge>
      </Card.Header>
      
      <Card.Body>
        <Row>
          <Col md={6}>
            <h6>Service Details</h6>
            <p className="mb-1"><strong>Type:</strong> {booking.serviceType}</p>
            <p className="mb-1"><strong>Description:</strong> {booking.issueDescription}</p>
            <p className="mb-1"><strong>Scheduled:</strong> {formatDate(booking.scheduledDate)}</p>
            <p className="mb-1"><strong>Duration:</strong> {booking.estimatedDuration} min</p>
            {booking.actualDuration && (
              <p className="mb-1"><strong>Actual Duration:</strong> {booking.actualDuration} min</p>
            )}
            {booking.totalCost && (
              <p className="mb-1"><strong>Total Cost:</strong> {formatCurrency(booking.totalCost)}</p>
            )}
          </Col>
          
          <Col md={6}>
            <h6>Contact Information</h6>
            <p className="mb-1"><strong>Address:</strong> {booking.customerAddress}</p>
            <p className="mb-1"><strong>Phone:</strong> {booking.customerPhone}</p>
            
            <h6 className="mt-3">Parties</h6>
            <p className="mb-1"><strong>Customer:</strong> {booking.customerName}</p>
            <p className="mb-1"><strong>Mechanic:</strong> {booking.mechanicName}</p>
          </Col>
        </Row>
        
        <div className="mt-3">
          <small className="text-muted">
            Created: {formatDate(booking.createdAt)}
            {booking.updatedAt !== booking.createdAt && (
              <span> | Updated: {formatDate(booking.updatedAt)}</span>
            )}
          </small>
        </div>
      </Card.Body>
      
      <Card.Footer>
        <div className="d-flex gap-2">
          {canCancel() && (
            <Button 
              variant="danger" 
              size="sm"
              onClick={() => onCancel(booking.id)}
            >
              Cancel Booking
            </Button>
          )}
          
          {canUpdateStatus() && (
            <Button 
              variant="success" 
              size="sm"
              onClick={() => onStatusUpdate(booking.id, getNextStatus())}
            >
              Mark as {getNextStatus()}
            </Button>
          )}
        </div>
      </Card.Footer>
    </Card>
  );
};

export default BookingCard;



