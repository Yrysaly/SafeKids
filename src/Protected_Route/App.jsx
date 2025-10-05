import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import About from "./About";
import Dashboard from "./Dashboard";
import Profile from "./Profile";
import Login from "./Login";
import ProtectedRoute from "./ProtectedRoutes";
import Product from "./Product";
import Navbar from "./Navbar";

export default function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<h2>Басты бет</h2>} />
        <Route path="/about" element={<About />} />


        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        
        <Route path="/dynamic/:id" element={<Product />} />

        
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}