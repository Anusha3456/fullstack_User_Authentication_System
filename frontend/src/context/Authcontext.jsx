//Creates a React Context called AuthContext to share authentication state throughout an app.
// Defines an AuthProvider component that stores an auth token and an isAuthenticated boolean in state.
// Exposes login and logout functions to update both the React state and localStorage.
// Wrap components with AuthProvider so any child can access authentication data and methods via AuthContext.



import React, { createContext, useState, useEffect } from 'react';

// Create the AuthContext
export const Authcontext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setisAuthenticated] = useState(false);
  const [token, setToken] = useState(null);

  // Check if the user is authenticated on mount
  useEffect(() => {
    const savedtoken = localStorage.getItem('token');
    if (savedtoken) {
      setToken(savedtoken);
      setisAuthenticated(true);  // Set the authentication state to true if token exists
    }
  }, []); // Empty dependency array ensures this runs only once when the component mounts

  // Call this function when the user logs in
  const login = (token) => {
    localStorage.setItem('token', token);
    setToken(token);
    setisAuthenticated(true);
  };

  // Call this function when the user logs out
  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setisAuthenticated(false);
  };

  return (
    <Authcontext.Provider value={{ isAuthenticated,token, login, logout }}>
      {children}
    </Authcontext.Provider>
  );
};


 