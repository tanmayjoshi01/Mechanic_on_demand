import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Badge, Button } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-toastify';
import axios from 'axios';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [usersResponse, bookingsResponse] = await Promise.all([
        axios.get('http://localhost:8081/api/admin/users', {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
            'Content-Type': 'application/json'
          }
        }),
        axios.get('http://localhost:8081/api/admin/bookings', {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`,
            'Content-Type': 'application/json'
          }
        })
      ]);
      
      setUsers(usersResponse.data);
      setBookings(bookingsResponse.data);
    } catch (error) {
      toast.error('Failed to fetch admin data');
    } finally {
      setLoading(false);
    }
  };

  const getRoleVariant = (role) => {
    switch (role) {
      case 'ADMIN': return 'danger';
      case 'MECHANIC': return 'primary';
      case 'CUSTOMER': return 'success';
      default: return 'secondary';
    }
  };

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

  const getStats = () => {
    const userStats = {
      total: users.length,
      customers: users.filter(u => u.role === 'CUSTOMER').length,
      mechanics: users.filter(u => u.role === 'MECHANIC').length,
      admins: users.filter(u => u.role === 'ADMIN').length
    };

    const bookingStats = {
      total: bookings.length,
      pending: bookings.filter(b => b.status === 'PENDING').length,
      completed: bookings.filter(b => b.status === 'COMPLETED').length,
      cancelled: bookings.filter(b => b.status === 'CANCELLED').length
    };

    return { userStats, bookingStats };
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

  const { userStats, bookingStats } = getStats();

  return (
    <Container className="mt-4">
      <Row>
        <Col>
          <h2 className="mb-4">Admin Dashboard</h2>

          {/* Statistics Cards */}
          <Row className="mb-4">
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h3 className="text-primary">{userStats.total}</h3>
                  <p className="mb-0">Total Users</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h3 className="text-success">{userStats.customers}</h3>
                  <p className="mb-0">Customers</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h3 className="text-info">{userStats.mechanics}</h3>
                  <p className="mb-0">Mechanics</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h3 className="text-warning">{bookingStats.total}</h3>
                  <p className="mb-0">Total Bookings</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Row>
            {/* Users Table */}
            <Col md={6}>
              <Card>
                <Card.Header className="d-flex justify-content-between align-items-center">
                  <h5>Users Management</h5>
                  <Button variant="outline-primary" size="sm" onClick={fetchData}>
                    🔄 Refresh
                  </Button>
                </Card.Header>
                <Card.Body>
                  <div className="table-responsive">
                    <Table striped hover size="sm">
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Role</th>
                          <th>Created</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map(user => (
                          <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>
                              <Badge bg={getRoleVariant(user.role)}>
                                {user.role}
                              </Badge>
                            </td>
                            <td>{formatDate(user.createdAt)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </div>
                </Card.Body>
              </Card>
            </Col>

            {/* Bookings Table */}
            <Col md={6}>
              <Card>
                <Card.Header className="d-flex justify-content-between align-items-center">
                  <h5>Bookings Overview</h5>
                  <Button variant="outline-primary" size="sm" onClick={fetchData}>
                    🔄 Refresh
                  </Button>
                </Card.Header>
                <Card.Body>
                  <div className="table-responsive">
                    <Table striped hover size="sm">
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Service</th>
                          <th>Customer</th>
                          <th>Mechanic</th>
                          <th>Status</th>
                          <th>Created</th>
                        </tr>
                      </thead>
                      <tbody>
                        {bookings.slice(0, 10).map(booking => (
                          <tr key={booking.id}>
                            <td>{booking.id}</td>
                            <td>{booking.serviceType}</td>
                            <td>{booking.customerName}</td>
                            <td>{booking.mechanicName}</td>
                            <td>
                              <Badge bg={getStatusVariant(booking.status)}>
                                {booking.status.replace('_', ' ')}
                              </Badge>
                            </td>
                            <td>{formatDate(booking.createdAt)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </div>
                  {bookings.length > 10 && (
                    <small className="text-muted">
                      Showing latest 10 bookings of {bookings.length} total
                    </small>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Additional Stats */}
          <Row className="mt-4">
            <Col md={6}>
              <Card>
                <Card.Header>
                  <h5>Booking Status Breakdown</h5>
                </Card.Header>
                <Card.Body>
                  <p><strong>Pending:</strong> {bookingStats.pending}</p>
                  <p><strong>Completed:</strong> {bookingStats.completed}</p>
                  <p><strong>Cancelled:</strong> {bookingStats.cancelled}</p>
                  <p><strong>In Progress:</strong> {bookingStats.total - bookingStats.pending - bookingStats.completed - bookingStats.cancelled}</p>
                </Card.Body>
              </Card>
            </Col>
            
            <Col md={6}>
              <Card>
                <Card.Header>
                  <h5>System Information</h5>
                </Card.Header>
                <Card.Body>
                  <p><strong>Admin User:</strong> {user.name}</p>
                  <p><strong>Email:</strong> {user.email}</p>
                  <p><strong>Role:</strong> {user.role}</p>
                  <p><strong>Last Updated:</strong> {new Date().toLocaleString()}</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminDashboard;



