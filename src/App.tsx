import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import DashboardHome from './pages/DashboardHome';
import Membership from './pages/Membership';
import Settings from './pages/Settings';
import Support from './pages/Support';
import HelpCenter from './pages/HelpCenter';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import Contact from './pages/Contact';
import UzaktanIsIlanlari from './pages/UzaktanIsIlanlari';
import FreelanceIsIlanlari from './pages/FreelanceIsIlanlari';
import OnlineIsIlanlari from './pages/OnlineIsIlanlari';

function App(): JSX.Element {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                {/* Dashboard Routes */}
                <Route path="/dashboard" element={<DashboardHome />} />
                <Route path="/dashboard/membership" element={<Membership />} />
                <Route path="/dashboard/settings" element={<Settings />} />

                {/* Public Routes */}
                <Route path="/support" element={<Support />} />
                <Route path="/help-center" element={<HelpCenter />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/uzaktan-is-ilanlari" element={<UzaktanIsIlanlari />} />
                <Route path="/freelance-is-ilanlari" element={<FreelanceIsIlanlari />} />
                <Route path="/online-is-ilanlari" element={<OnlineIsIlanlari />} />

                {/* Catch all */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </Router>
    );
}

export default App;

