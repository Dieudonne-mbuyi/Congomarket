// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Listings from "./pages/Listings";
import AdDetails from "./pages/AdDetails";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddListing from "./pages/AddListing";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <main style={{ padding: 20, maxWidth: 1000, margin: "0 auto" }}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/annonces" element={<Listings />} />
                    <Route path="/annonce/:id" element={<AdDetails />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/login" element={<Login />} />
                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/add-listing"
                        element={
                            <ProtectedRoute>
                                <AddListing />
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </main>
        </BrowserRouter>
    );
}
