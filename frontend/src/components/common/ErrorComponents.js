import React from 'react';
import { Alert, Spinner } from 'react-bootstrap';

// Loading Spinner Component
export const LoadingSpinner = ({ size = 'sm', text = 'Loading...' }) => (
  <div className="text-center">
    <Spinner animation="border" size={size} />
    <p className="mt-2">{text}</p>
  </div>
);

// Error Alert Component
export const ErrorAlert = ({ error, onDismiss }) => (
  <Alert variant="danger" dismissible onClose={onDismiss}>
    <Alert.Heading>Error!</Alert.Heading>
    <p>{error}</p>
  </Alert>
);

// Success Alert Component
export const SuccessAlert = ({ message, onDismiss }) => (
  <Alert variant="success" dismissible onClose={onDismiss}>
    <Alert.Heading>Success!</Alert.Heading>
    <p>{message}</p>
  </Alert>
);

// Warning Alert Component
export const WarningAlert = ({ message, onDismiss }) => (
  <Alert variant="warning" dismissible onClose={onDismiss}>
    <Alert.Heading>Warning!</Alert.Heading>
    <p>{message}</p>
  </Alert>
);

// Info Alert Component
export const InfoAlert = ({ message, onDismiss }) => (
  <Alert variant="info" dismissible onClose={onDismiss}>
    <Alert.Heading>Info</Alert.Heading>
    <p>{message}</p>
  </Alert>
);

// Form Error Component
export const FormError = ({ errors, field }) => {
  if (!errors || !errors[field]) return null;
  
  return (
    <div className="text-danger small mt-1">
      {errors[field]}
    </div>
  );
};

// Network Error Component
export const NetworkError = ({ onRetry }) => (
  <Alert variant="danger">
    <Alert.Heading>Connection Error</Alert.Heading>
    <p>Unable to connect to the server. Please check your internet connection.</p>
    {onRetry && (
      <hr />
      <div className="d-flex justify-content-end">
        <button className="btn btn-outline-danger" onClick={onRetry}>
          Retry
        </button>
      </div>
    )}
  </Alert>
);

// Unauthorized Access Component
export const UnauthorizedAccess = ({ message = "You don't have permission to access this page." }) => (
  <div className="text-center mt-5">
    <Alert variant="warning">
      <Alert.Heading>Access Denied</Alert.Heading>
      <p>{message}</p>
    </Alert>
  </div>
);




