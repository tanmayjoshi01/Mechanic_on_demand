// Enhanced Error Handling Utilities
import { toast } from 'react-toastify';

export const ErrorTypes = {
  NETWORK_ERROR: 'NETWORK_ERROR',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  AUTHENTICATION_ERROR: 'AUTHENTICATION_ERROR',
  AUTHORIZATION_ERROR: 'AUTHORIZATION_ERROR',
  SERVER_ERROR: 'SERVER_ERROR',
  UNKNOWN_ERROR: 'UNKNOWN_ERROR'
};

export const getErrorType = (error) => {
  if (!error.response) {
    return ErrorTypes.NETWORK_ERROR;
  }
  
  const status = error.response.status;
  
  switch (status) {
    case 400:
      return ErrorTypes.VALIDATION_ERROR;
    case 401:
      return ErrorTypes.AUTHENTICATION_ERROR;
    case 403:
      return ErrorTypes.AUTHORIZATION_ERROR;
    case 500:
      return ErrorTypes.SERVER_ERROR;
    default:
      return ErrorTypes.UNKNOWN_ERROR;
  }
};

export const getErrorMessage = (error) => {
  const errorType = getErrorType(error);
  
  switch (errorType) {
    case ErrorTypes.NETWORK_ERROR:
      return 'Network error. Please check your internet connection.';
    case ErrorTypes.VALIDATION_ERROR:
      return error.response?.data?.error || 'Invalid data provided.';
    case ErrorTypes.AUTHENTICATION_ERROR:
      return 'Please log in to continue.';
    case ErrorTypes.AUTHORIZATION_ERROR:
      return 'You do not have permission to perform this action.';
    case ErrorTypes.SERVER_ERROR:
      return 'Server error. Please try again later.';
    default:
      return 'An unexpected error occurred.';
  }
};

export const handleApiError = (error, showToast = true) => {
  const message = getErrorMessage(error);
  const errorType = getErrorType(error);
  
  if (showToast) {
    // You can customize toast based on error type
    switch (errorType) {
      case ErrorTypes.AUTHENTICATION_ERROR:
        toast.error(message);
        break;
      case ErrorTypes.AUTHORIZATION_ERROR:
        toast.warning(message);
        break;
      default:
        toast.error(message);
    }
  }
  
  return {
    message,
    type: errorType,
    status: error.response?.status,
    data: error.response?.data
  };
};
