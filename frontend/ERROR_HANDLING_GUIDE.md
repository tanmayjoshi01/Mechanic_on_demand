# Frontend Error Handling Guide

## Overview
This guide covers the comprehensive error handling system implemented in the Mechanic On Demand frontend application.

## Error Handling Components

### 1. Error Types
```javascript
const ErrorTypes = {
  NETWORK_ERROR: 'NETWORK_ERROR',
  VALIDATION_ERROR: 'VALIDATION_ERROR', 
  AUTHENTICATION_ERROR: 'AUTHENTICATION_ERROR',
  AUTHORIZATION_ERROR: 'AUTHORIZATION_ERROR',
  SERVER_ERROR: 'SERVER_ERROR',
  UNKNOWN_ERROR: 'UNKNOWN_ERROR'
};
```

### 2. Error Handler Utility (`utils/errorHandler.js`)
- **`getErrorType(error)`** - Determines error type based on HTTP status
- **`getErrorMessage(error)`** - Returns user-friendly error messages
- **`handleApiError(error, showToast)`** - Centralized error handling with optional toast notifications

### 3. Error Components (`components/common/ErrorComponents.js`)
- **`ErrorAlert`** - Displays error messages with dismiss option
- **`SuccessAlert`** - Shows success messages
- **`WarningAlert`** - Displays warning messages
- **`InfoAlert`** - Shows informational messages
- **`LoadingSpinner`** - Loading indicator with custom text
- **`NetworkError`** - Specialized component for network issues
- **`UnauthorizedAccess`** - Component for access denied scenarios
- **`FormError`** - Field-specific validation errors

### 4. API Service (`services/api.js`)
- Centralized API calls with automatic error handling
- Request/response interceptors for global error management
- Automatic token management
- Timeout handling (10 seconds)

## Error Handling Flow

### 1. API Call Error Handling
```javascript
try {
  const response = await api.post('/auth/login', { email, password });
  return { success: true, data: response.data };
} catch (error) {
  const errorInfo = handleApiError(error, false);
  return { 
    success: false, 
    error: errorInfo.message,
    errorType: errorInfo.type
  };
}
```

### 2. Component Error Handling
```javascript
const [error, setError] = useState('');
const [loading, setLoading] = useState(false);

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError('');

  const result = await authAPI.login(email, password);
  
  if (result.success) {
    // Handle success
  } else {
    setError(result.error);
    toast.error(result.error);
  }
  
  setLoading(false);
};
```

### 3. Global Error Interceptor
```javascript
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const errorInfo = handleApiError(error, false);
    
    if (errorInfo.type === 'AUTHENTICATION_ERROR') {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    
    return Promise.reject(errorInfo);
  }
);
```

## Error Testing

### Error Handling Test Component
Access the error handling test suite at `/error-test` to test various error scenarios:

1. **Valid Login** - Tests successful authentication
2. **Invalid Login** - Tests wrong credentials
3. **Duplicate Registration** - Tests email already exists
4. **Get Mechanics (No Auth)** - Tests unauthorized access
5. **Access Admin (Unauthorized)** - Tests role-based access
6. **Network Error Test** - Tests connection issues

## Error Messages by Type

### Network Errors
- **Message:** "Network error. Please check your internet connection."
- **Action:** Show retry button, check connection

### Validation Errors (400)
- **Message:** Server-provided validation message
- **Action:** Highlight form fields, show field-specific errors

### Authentication Errors (401)
- **Message:** "Please log in to continue."
- **Action:** Redirect to login page, clear tokens

### Authorization Errors (403)
- **Message:** "You do not have permission to perform this action."
- **Action:** Show access denied component, redirect to appropriate page

### Server Errors (500)
- **Message:** "Server error. Please try again later."
- **Action:** Show retry option, log error for debugging

## Best Practices

### 1. Always Handle Errors
```javascript
// Good
const result = await api.get('/data');
if (result.success) {
  setData(result.data);
} else {
  setError(result.error);
}

// Bad
const data = await api.get('/data'); // Unhandled error
```

### 2. Show Loading States
```javascript
const [loading, setLoading] = useState(false);

const handleAction = async () => {
  setLoading(true);
  try {
    await performAction();
  } finally {
    setLoading(false);
  }
};
```

### 3. Provide User Feedback
```javascript
// Show toast notifications
toast.error('Login failed');
toast.success('Registration successful');

// Show inline errors
{error && <ErrorAlert error={error} />}
```

### 4. Graceful Degradation
```javascript
// Handle missing data gracefully
const user = data?.user || { name: 'Guest' };
```

## Testing Error Scenarios

### Manual Testing
1. **Network Issues:** Disconnect internet, test API calls
2. **Invalid Data:** Submit forms with invalid data
3. **Unauthorized Access:** Try accessing protected routes without login
4. **Role Restrictions:** Test role-based access controls

### Automated Testing
Use the Error Handling Test component to run comprehensive error tests:
- Navigate to `/error-test`
- Click test buttons to simulate various error conditions
- Verify error messages and handling behavior

## Error Logging

### Console Logging
```javascript
console.error('API Error:', error);
console.warn('Validation Error:', validationErrors);
```

### User-Friendly Messages
- Always show user-friendly error messages
- Avoid technical jargon
- Provide actionable guidance when possible

## Recovery Strategies

### 1. Retry Mechanisms
```javascript
const retryApiCall = async (apiCall, maxRetries = 3) => {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await apiCall();
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
    }
  }
};
```

### 2. Fallback Data
```javascript
const [mechanics, setMechanics] = useState([]);

const loadMechanics = async () => {
  const result = await mechanicsAPI.getAll();
  if (result.success) {
    setMechanics(result.data);
  } else {
    // Use cached data or show empty state
    setMechanics([]);
  }
};
```

This comprehensive error handling system ensures a robust and user-friendly experience even when things go wrong.




