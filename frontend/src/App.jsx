// App.jsx
import { BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import { AuthProvider } from './context/Authcontext'; // Import the AuthProvider correctly
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import Privateroute from './Privateroute';
import Navbar from './components/Navbar';
import Home from './components/Home';


function App() {
  return (
    // Wrap your app with AuthProvider to make the context accessible everywhere
    <AuthProvider>
      <Router>
        {/* Navbar will always be visible */}
        <Navbar />

        {/* Define your routes */}
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          {/* Protect the Dashboard route */}
          <Route path="/Dashboard" element={<Privateroute><Dashboard /></Privateroute>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
