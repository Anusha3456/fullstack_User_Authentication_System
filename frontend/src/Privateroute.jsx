import { useContext } from 'react';
import  { Authcontext } from './context/Authcontext';
import { Navigate } from 'react-router-dom';

const Privateroute = ({ children }) => {
  const { isAuthenticated } = useContext(Authcontext);
  return isAuthenticated ? children : <Navigate to="/login" />;
};

export default Privateroute;
