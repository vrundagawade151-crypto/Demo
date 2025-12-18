import './App.css'
import { Routes, Route } from "react-router-dom";
import { Signup } from './Signup.jsx';
import { Login } from './Login.jsx';
import { Dashboard } from './Dashboard.jsx';
import Home from './Home.jsx';
import Home_Login from './Home_Login.jsx';
import { Link } from "react-router-dom";


function App() {
  return (
      <Routes>
        <Home_Login >
        <Route path="/profile" element={<Profile />} />
        <Route path="/role" element={<Role />} />
        </Home_Login>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/home_login" element={<Home_Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="*" element={<h2>Page Not Found</h2>} />
    </Routes>
  );
}

export default App;
