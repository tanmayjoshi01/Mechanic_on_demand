import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import SockJS from 'sockjs-client';
import { toast } from 'react-toastify';
import { useAuth } from './AuthContext';

const SocketContext = createContext();

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
};

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [connected, setConnected] = useState(false);
  const { user, token } = useAuth();

  const connect = useCallback(() => {
    try {
      const sock = new SockJS('http://localhost:8081/ws');
      setSocket(sock);
      setConnected(true);
      
      sock.onopen = () => {
        console.log('WebSocket connected');
        setConnected(true);
        if (user) {
          subscribeToNotifications(sock);
        }
      };
      
      sock.onclose = () => {
        console.log('WebSocket disconnected');
        setConnected(false);
      };
      
      sock.onerror = (error) => {
        console.error('WebSocket error:', error);
        setConnected(false);
      };
    } catch (error) {
      console.error('Failed to create WebSocket connection:', error);
      setConnected(false);
    }
  }, [user]);

  const disconnect = useCallback(() => {
    if (socket) {
      socket.close();
      setSocket(null);
      setConnected(false);
    }
  }, [socket]);

  useEffect(() => {
    // Temporarily disable WebSocket to prevent infinite loop
    // TODO: Fix WebSocket authentication and re-enable
    /*
    if (user && token) {
      connect();
    } else {
      disconnect();
    }

    return () => {
      disconnect();
    };
    */
  }, [user, token, connect, disconnect]);

  const subscribeToNotifications = (sock) => {
    if (!sock || !user) return;

    // For now, we'll simulate notifications since we need STOMP for proper topic subscription
    // In a real implementation, you'd need to implement STOMP protocol or use a different approach
    console.log('Subscribed to notifications for user:', user.id);
  };

  const sendMessage = (message) => {
    if (socket && connected) {
      socket.send(JSON.stringify(message));
    }
  };

  const value = {
    socket,
    connected,
    sendMessage,
    subscribeToNotifications
  };

  return (
    <SocketContext.Provider value={value}>
      {children}
    </SocketContext.Provider>
  );
};
